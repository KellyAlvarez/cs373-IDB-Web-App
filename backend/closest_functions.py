import json
import requests
from sqlalchemy.exc import SQLAlchemyError
from models import HealthService

def extract_address(raw_str):
    try:
        outer = json.loads(raw_str)
        inner = json.loads(outer.get("human_address", "{}"))
        address = inner.get("address", "")
        if not address:
            print(f"[DEBUG] extract_address: Empty 'address' in inner JSON: {inner}")
        return address
    except (json.JSONDecodeError, TypeError, AttributeError, KeyError) as e:
        print(f"[ERROR] extract_address failed: {e} | input: {raw_str}")
        return ""

def get_distance(origin, destination):
    API_KEY = "AIzaSyAC-YDovcmfmt3ZyZ2A2NtsFwcmTZVEfgg"
    try:
        if not origin or not destination:
            print(f"[DEBUG] get_distance: Empty origin or destination: origin='{origin}', destination='{destination}'")
            return float('inf')

        url = (
            "https://maps.googleapis.com/maps/api/distancematrix/json?"
            f"origins={origin.replace(' ', '+')}"
            f"&destinations={destination.replace(' ', '+')}"
            f"&units=imperial"
            f"&key={API_KEY}"
        )
        response = requests.get(url)
        response.raise_for_status()

        google_response = response.json()
        distance = google_response["rows"][0]["elements"][0]["distance"]["value"]
        if distance is None:
            print(f"[DEBUG] get_distance: Distance not found in API response: {google_response}")
            return float('inf')
        return distance
    except requests.RequestException as e:
        print(f"[ERROR] get_distance request failed: {e}")
        return float('inf')
    except (IndexError, KeyError, TypeError) as e:
        print(f"[ERROR] get_distance parsing failed: {e}")
        return float('inf')

def find_closest_entities(app, instance, session, entity_class, instance_address_attr, instance_closest_attr, entity_address_attr, top_k=3):
    try:
        # Get instance address
        instance_address = getattr(instance, instance_address_attr)
        if isinstance(instance, HealthService):
            instance_address = extract_address(instance_address)

        if not instance_address:
            app.logger.warning(f"[DEBUG] Empty instance address for {instance.__class__.__name__} id={getattr(instance, 'id', 'unknown')}")
            print(f"[DEBUG] Empty instance address for {instance}")
            return []

        # Check cache, compute if missing or empty
        cached = getattr(instance, instance_closest_attr, None)
        if cached in (None, "", "null", "[]"):
            app.logger.warning(f"[DEBUG] No cached value for {instance_closest_attr}, computing distances")
            print(f"[DEBUG] No cached value, computing distances")
        else:
            app.logger.warning(f"[DEBUG] Using cached value for {instance_closest_attr}: {cached}")
            print(f"[DEBUG] Using cached value: {cached}")
            return json.loads(cached)

        # Fetch all entities
        try:
            all_entities = session.query(entity_class).all()
            print(f"[DEBUG] Fetched {len(all_entities)} entities of type {entity_class.__name__}")
            if not all_entities:
                app.logger.warning(f"[DEBUG] No entities found for {entity_class.__name__}")
                return []
        except SQLAlchemyError as e:
            app.logger.error(f"[ERROR] SQLAlchemy query failed for {entity_class.__name__}: {e}")
            print(f"[ERROR] SQLAlchemy query failed for {entity_class.__name__}: {e}")
            return []

        # Compute distances
        distances = []
        for e in all_entities:
            try:
                entity_addr = getattr(e, entity_address_attr)
                if entity_class == HealthService:
                    entity_addr = extract_address(entity_addr)
                if not entity_addr:
                    print(f"[DEBUG] Empty address for entity {entity_class.__name__} id={getattr(e, 'id', 'unknown')}")
                    continue
                dist = get_distance(instance_address, entity_addr)
                distances.append((e.id, dist))
                print(f"[DEBUG] Distance from {instance_address} to {entity_addr} = {dist}")
            except Exception as ex:
                app.logger.error(f"[ERROR] Distance computation failed for entity {getattr(e, 'id', 'unknown')}: {ex}")
                print(f"[ERROR] Distance computation failed for entity {getattr(e, 'id', 'unknown')}: {ex}")
                continue

        if not distances:
            app.logger.warning(f"[DEBUG] No valid distances computed for {instance.__class__.__name__} id={getattr(instance, 'id', 'unknown')}")
            print(f"[DEBUG] No valid distances computed, returning empty list")
            return []

        # Take top k
        top_ids = [t[0] for t in sorted(distances, key=lambda x: x[1])[:top_k]]
        app.logger.warning(f"[DEBUG] Top {top_k} IDs: {top_ids}")
        print(f"[DEBUG] Top {top_k} IDs: {top_ids}")

        # Save to instance
        try:
            setattr(instance, instance_closest_attr, json.dumps(top_ids))
            session.commit()
        except SQLAlchemyError as e:
            app.logger.error(f"[ERROR] Failed to save top entities: {e}")
            print(f"[ERROR] Failed to save top entities: {e}")

        return top_ids

    except Exception as e:
        app.logger.error(f"[ERROR] Unexpected error in find_closest_entities: {e}")
        print(f"[ERROR] Unexpected error in find_closest_entities: {e}")
        return []
