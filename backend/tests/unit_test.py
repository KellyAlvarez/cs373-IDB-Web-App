import os
import unittest

from unittest.mock import patch

# Use an in-memory SQLite DB for tests BEFORE importing the app module.
# This ensures create_app() inside app.py initializes against SQLite.
os.environ["DATABASE_URL"] = "sqlite+pysqlite:///:memory:"

from app import app
from db import get_session
from models import Base, Pharmacy, HealthService, Clinic

class BackendAPITestCase(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        """
        One-time app + DB init for all tests.
        """
        app.config["TESTING"] = True
        cls.client = app.test_client()

        # Create schema (defensive: app usually does this, but keep it explicit)
        # Using the same engine the app already initialized.
        with app.app_context():
            sess = get_session()
            # Seed Pharmacies * 3
            p1 = Pharmacy(
                pharmacy_name="HEB PHARMACY #094",
                pharmacy_address="2409 E Interstate Highway 2",
                pharmacy_zip="78572",
                pharmacy_phone_number="9562056755",
                pharmacy_county="108 - ",
                pharmacy_delivers="No",
                pharmacy_medicaid="Yes",
            )
            p2 = Pharmacy(
                pharmacy_name="WALGREENS #12165",
                pharmacy_address="3901 E Davis St",
                pharmacy_zip="77301",
                pharmacy_phone_number="9367606600",
                pharmacy_county="170 - ",
                pharmacy_delivers="No",
                pharmacy_medicaid="Yes",
            )
            p3 = Pharmacy(
                pharmacy_name="Costco Pharmacy #1018",
                pharmacy_address="3836 Richmond Ave",
                pharmacy_zip="77027",
                pharmacy_phone_number="8323255859",
                pharmacy_county="101 - ",
                pharmacy_delivers="No",
                pharmacy_medicaid="Yes",
            )
            sess.add_all([p1, p2, p3])

            # Seed Health Services * 3
            # Note: since our street_address is stored as JSON
            # too keep it consistent, we use a JSON-encoded string
            hs1 = HealthService(
                facility_name="Bastrop WIC Clinic",
                street_address='{"address":"443 Texas Highway 71","city":"Bastrop"}',
                zip_code="78602",
                hours="Mon 7:30-7",
                website="No website available",
                phone_number="512-972-4942",
            )
            hs2 = HealthService(
                facility_name="Blackland Neighborhood Center",
                street_address='{"address":"2005 Salina St","city":"Austin"}',
                zip_code="78722",
                hours="Mon-Fri 8-4:30",
                website="No website available",
                phone_number="512-972-5790",
            )
            hs3 = HealthService(
                facility_name="Clarksville Community Health Center",
                street_address='{"address":"1000 Toyath Street","city":"Austin"}',
                zip_code="78703",
                hours="Mon-Fri 8-4:30",
                website='{"url":"http://www.example.com"}',
                phone_number="No phone number listed",
            )
            sess.add_all([hs1, hs2, hs3])

            # Seed Clinics * 3
            c1 = Clinic(
                name="AIDS Services of Austin - Moody Medical Clinic",
                address="3836 Richmond Ave",
                city="AUSTIN",
                state="TX",
                zip="78752",
                license_type="HIV/STD",
            )
            c2 = Clinic(
                name="Austin Regional Clinic - Anderson Mill",
                address="3901 E Davis St",
                city="AUSTIN",
                state="TX",
                zip="78750",
                license_type="Private",
            )
            c3 = Clinic(
                name="University of Texas, School of Nursing - Family Wellness Center",
                address="2409 E Interstate Highway 2",
                city="AUSTIN",
                state="TX",
                zip="78722",
                license_type="FQHC",
            )
            sess.add_all([c1, c2, c3])

            sess.commit()

            # Keep the inserted primary keys for later assertions
            cls.pharmacy_ids = [p1.id, p2.id, p3.id]
            cls.service_ids = [hs1.id, hs2.id, hs3.id]
            cls.clinic_ids = [c1.id, c2.id, c3.id]

    
    # test 1: test pharmacy get by id - both a valid id and an invalid id
    def test_get_pharmacy_by_id_ok_and_404(self):
        existing_id = self.pharmacy_ids[0]
        resp_ok = self.client.get(f"/api/pharmacies/{existing_id}")
        self.assertEqual(resp_ok.status_code, 200)
        payload = resp_ok.get_json()
        self.assertEqual(payload["id"], existing_id)
        self.assertEqual(payload["pharmacy_name"], "HEB PHARMACY #094")
        self.assertEqual(payload["pharmacy_zip"], "78572")

        resp_404 = self.client.get("/api/pharmacies/99999")
        self.assertEqual(resp_404.status_code, 404)
        self.assertEqual(resp_404.get_json()["error"], "Pharmacy not found")

    # test 2: test pharmacy sync
    def test_pharmacies_sync_get_banner(self):
        resp = self.client.get("/api/pharmacies/sync")
        self.assertEqual(resp.status_code, 200)
        self.assertEqual(
            resp.get_json()["message"],
            "make a POST request to this endpoint to import data. :-)"
        )

    # test 3: test pharmacy listing (with pagination)
    def test_list_pharmacies_pagination(self):
        page_size = 2
        r1 = self.client.get(f"/api/pharmacies/?page=1&page_size={page_size}")
        self.assertEqual(r1.status_code, 200)
        d1 = r1.get_json()
        self.assertEqual(d1["page"], 1)
        self.assertEqual(d1["page_size"], page_size)
        self.assertEqual(d1["total"], 3)
        self.assertEqual(d1["num_pages"], 2)
        self.assertEqual(len(d1["pharmacies"]), page_size)

        # gather all pages to avoid relying on implicit DB order
        seen = {}
        for page in range(1, d1["num_pages"] + 1):
            r = self.client.get(f"/api/pharmacies/?page={page}&page_size={page_size}")
            self.assertEqual(r.status_code, 200)
            data = r.get_json()
            for item in data["pharmacies"]:
                seen[item["id"]] = item

        # exact value checks by id
        p1, p2, p3 = self.pharmacy_ids
        self.assertEqual(seen[p1]["name"], "HEB PHARMACY #094")
        self.assertEqual(seen[p1]["pharmacy_zip"], "78572")
        self.assertEqual(seen[p1]["pharmacy_medicaid"], "Yes")

        self.assertEqual(seen[p2]["name"], "WALGREENS #12165")
        self.assertEqual(seen[p2]["pharmacy_zip"], "77301")

        self.assertEqual(seen[p3]["name"], "Costco Pharmacy #1018")
        self.assertEqual(seen[p3]["pharmacy_zip"], "77027")

        self.assertEqual(len(seen), 3)

    # test 4: test health service listing (with pagination)
    def test_list_health_services_pagination(self):
        page_size = 2
        r1 = self.client.get(f"/api/services/?page=1&page_size={page_size}")
        self.assertEqual(r1.status_code, 200)
        d1 = r1.get_json()
        self.assertEqual(d1["page"], 1)
        self.assertEqual(d1["page_size"], page_size)
        self.assertEqual(d1["total"], 3)
        self.assertEqual(d1["num_pages"], 2)
        self.assertEqual(len(d1["health_services"]), page_size)

        seen = {}
        for page in range(1, d1["num_pages"] + 1):
            r = self.client.get(f"/api/services/?page={page}&page_size={page_size}")
            self.assertEqual(r.status_code, 200)
            data = r.get_json()
            for item in data["health_services"]:
                seen[item["id"]] = item

        s1, s2, s3 = self.service_ids
        self.assertEqual(seen[s1]["name"], "Bastrop WIC Clinic")
        self.assertEqual(seen[s1]["zip_code"], "78602")
        self.assertIn("Bastrop", seen[s1]["street_address"])

        self.assertEqual(seen[s2]["name"], "Blackland Neighborhood Center")
        self.assertEqual(seen[s2]["zip_code"], "78722")

        self.assertEqual(seen[s3]["name"], "Clarksville Community Health Center")
        self.assertEqual(seen[s3]["zip_code"], "78703")

        self.assertEqual(len(seen), 3)

    # test 5: test health service get by id - both a valid id and an invalid id
    def test_get_health_service_by_id_ok_and_404(self):
        existing_id = self.service_ids[0]
        resp_ok = self.client.get(f"/api/services/{existing_id}")
        self.assertEqual(resp_ok.status_code, 200)
        payload = resp_ok.get_json()
        self.assertEqual(payload["id"], existing_id)
        self.assertEqual(payload["facility_name"], "Bastrop WIC Clinic")
        self.assertEqual(payload["zip_code"], "78602")

        resp_404 = self.client.get("/api/services/99999")
        self.assertEqual(resp_404.status_code, 404)
        self.assertEqual(resp_404.get_json()["error"], "Service not found")

    # test 6: test health service sync
    def test_health_services_sync_get_banner(self):
        resp = self.client.get("/api/services/sync")
        self.assertEqual(resp.status_code, 200)
        self.assertEqual(
            resp.get_json()["message"],
            "make a POST request to this endpoint to import data. :-)"
        )

    # test 7: test clinic listing (with pagination)
    def test_list_clinics_pagination(self):
        page_size = 2
        r1 = self.client.get(f"/api/clinics/?page=1&page_size={page_size}")
        self.assertEqual(r1.status_code, 200)
        d1 = r1.get_json()
        self.assertEqual(d1["page"], 1)
        self.assertEqual(d1["page_size"], page_size)
        self.assertEqual(d1["total"], 3)
        self.assertEqual(len(d1["clinics"]), page_size)

        # derive num_pages locally since clinics listing doesn't return it
        num_pages = (d1["total"] + page_size - 1) // page_size

        seen = {}
        for page in range(1, num_pages + 1):
            r = self.client.get(f"/api/clinics/?page={page}&page_size={page_size}")
            self.assertEqual(r.status_code, 200)
            data = r.get_json()
            for item in data["clinics"]:
                seen[item["id"]] = item

        c1, c2, c3 = self.clinic_ids
        self.assertEqual(seen[c1]["name"], "AIDS Services of Austin - Moody Medical Clinic")
        self.assertEqual(seen[c1]["clinic_zip"], "78752")
        self.assertEqual(seen[c1]["clinic_license_type"], "HIV/STD")

        self.assertEqual(seen[c2]["name"], "Austin Regional Clinic - Anderson Mill")
        self.assertEqual(seen[c2]["clinic_license_type"], "Private")

        self.assertEqual(seen[c3]["name"], "University of Texas, School of Nursing - Family Wellness Center")
        self.assertEqual(seen[c3]["clinic_license_type"], "FQHC")

        self.assertEqual(len(seen), 3)

    # test 8: test clinic get by id - both a valid id and an invalid id
    def test_get_clinic_by_id_ok_and_404(self):
        existing_id = self.clinic_ids[0]

        resp_ok = self.client.get(f"/api/clinics/{existing_id}")
        self.assertEqual(resp_ok.status_code, 200)
        payload = resp_ok.get_json()
        self.assertEqual(payload["id"], existing_id)
        self.assertEqual(payload["name"], "AIDS Services of Austin - Moody Medical Clinic")
        self.assertEqual(payload["clinic_state"], "TX")
        self.assertEqual(payload["clinic_city"], "AUSTIN")
        self.assertEqual(payload["clinic_zip"], "78752")
        self.assertEqual(payload["address"], "3836 Richmond Ave")

        resp_404 = self.client.get("/api/clinics/99999")
        self.assertEqual(resp_404.status_code, 404)
        self.assertEqual(resp_404.get_json()["error"], "clinic not found")

    # add 6 new tests, one per each new endpoint
    # test 9
    def test_clinic_closest_pharmacies(self):
        clinic_id = self.clinic_ids[0]
        # Decide the mock order
        expected_ids = [self.pharmacy_ids[1], self.pharmacy_ids[0], self.pharmacy_ids[2]]
        expected_map = {
            "WALGREENS #12165": expected_ids[0],
            "HEB PHARMACY #094": expected_ids[1],
            "Costco Pharmacy #1018": expected_ids[2],
        }

        with patch("routes.clinics.find_closest_entities", return_value=expected_ids):
            ok = self.client.get(f"/api/clinics/{clinic_id}/closest_pharmacies")
            self.assertEqual(ok.status_code, 200)
            body = ok.get_json()
            self.assertEqual(body["clinic_id"], clinic_id)
            self.assertEqual(body["closest_pharmacies"], expected_map)

        # invalid id -> 404
        notfound = self.client.get("/api/clinics/99999/closest_pharmacies")
        self.assertEqual(notfound.status_code, 404)

    # test 10
    def test_clinic_closest_services(self):
        clinic_id = self.clinic_ids[1]
        expected_ids = [self.service_ids[2], self.service_ids[0], self.service_ids[1]]
        expected_map = {
            "Clarksville Community Health Center": expected_ids[0],
            "Bastrop WIC Clinic": expected_ids[1],
            "Blackland Neighborhood Center": expected_ids[2],
        }

        with patch("routes.clinics.find_closest_entities", return_value=expected_ids):
            ok = self.client.get(f"/api/clinics/{clinic_id}/closest_services")
            self.assertEqual(ok.status_code, 200)
            body = ok.get_json()
            self.assertEqual(body["clinic_id"], clinic_id)
            self.assertEqual(body["closest_services"], expected_map)

        nf = self.client.get("/api/clinics/99999/closest_services")
        self.assertEqual(nf.status_code, 404)

    # test 11
    def test_pharmacy_closest_clinics(self):
        pharmacy_id = self.pharmacy_ids[0]
        expected_ids = [self.clinic_ids[2], self.clinic_ids[1], self.clinic_ids[0]]
        expected_map = {
            "University of Texas, School of Nursing - Family Wellness Center": expected_ids[0],
            "Austin Regional Clinic - Anderson Mill": expected_ids[1],
            "AIDS Services of Austin - Moody Medical Clinic": expected_ids[2],
        }

        with patch("routes.pharmacies.find_closest_entities", return_value=expected_ids):
            ok = self.client.get(f"/api/pharmacies/{pharmacy_id}/closest_clinics")
            self.assertEqual(ok.status_code, 200)
            body = ok.get_json()
            self.assertEqual(body["pharmacy_id"], pharmacy_id)
            self.assertEqual(body["closest_clinics"], expected_map)

        nf = self.client.get("/api/pharmacies/99999/closest_clinics")
        self.assertEqual(nf.status_code, 404)

    # test 12
    def test_pharmacy_closest_services(self):
        pharmacy_id = self.pharmacy_ids[1]
        expected_ids = [self.service_ids[1], self.service_ids[0], self.service_ids[2]]
        expected_map = {
            "Blackland Neighborhood Center": expected_ids[0],
            "Bastrop WIC Clinic": expected_ids[1],
            "Clarksville Community Health Center": expected_ids[2],
        }

        with patch("routes.pharmacies.find_closest_entities", return_value=expected_ids):
            ok = self.client.get(f"/api/pharmacies/{pharmacy_id}/closest_services")
            self.assertEqual(ok.status_code, 200)
            body = ok.get_json()
            self.assertEqual(body["pharmacy_id"], pharmacy_id)
            self.assertEqual(body["closest_services"], expected_map)

        nf = self.client.get("/api/pharmacies/99999/closest_services")
        self.assertEqual(nf.status_code, 404)

    # test 13
    def test_service_closest_pharmacies(self):
        service_id = self.service_ids[0]
        expected_ids = [self.pharmacy_ids[2], self.pharmacy_ids[0], self.pharmacy_ids[1]]
        expected_map = {
            "Costco Pharmacy #1018": expected_ids[0],
            "HEB PHARMACY #094": expected_ids[1],
            "WALGREENS #12165": expected_ids[2],
        }

        with patch("routes.services.find_closest_entities", return_value=expected_ids):
            ok = self.client.get(f"/api/services/{service_id}/closest_pharmacies")
            self.assertEqual(ok.status_code, 200)
            body = ok.get_json()
            self.assertEqual(body["service_id"], service_id)
            self.assertEqual(body["closest_pharmacies"], expected_map)

        nf = self.client.get("/api/services/99999/closest_pharmacies")
        self.assertEqual(nf.status_code, 404)

    # test 14
    def test_service_closest_clinics(self):
        service_id = self.service_ids[1]
        expected_ids = [self.clinic_ids[1], self.clinic_ids[0], self.clinic_ids[2]]
        expected_map = {
            "Austin Regional Clinic - Anderson Mill": expected_ids[0],
            "AIDS Services of Austin - Moody Medical Clinic": expected_ids[1],
            "University of Texas, School of Nursing - Family Wellness Center": expected_ids[2],
        }

        with patch("routes.services.find_closest_entities", return_value=expected_ids):
            ok = self.client.get(f"/api/services/{service_id}/closest_clinics")
            self.assertEqual(ok.status_code, 200)
            body = ok.get_json()
            self.assertEqual(body["service_id"], service_id)
            self.assertEqual(body["closest_clinics"], expected_map)

        nf = self.client.get("/api/services/99999/closest_clinics")
        self.assertEqual(nf.status_code, 404)

    # phase 3 tests for searching
    # test 15: search endpoint
    def test_search_api_phrase_and_categories(self):
        resp = self.client.get("/api/search_api/search?search_by=Bastrop%20WIC")
        self.assertEqual(resp.status_code, 200)
        payload = resp.get_json()

        self.assertEqual(payload["query"], "Bastrop WIC")

        self.assertIn("services", payload)
        self.assertIn("clinics", payload)
        self.assertIn("pharmacies", payload)

        self.assertGreaterEqual(len(payload["services"]), 1)
        self.assertEqual(payload["services"][0]["name"], "Bastrop WIC Clinic")

        self.assertIsInstance(payload["clinics"], list)
        self.assertIsInstance(payload["pharmacies"], list)
    
    # test 16
    def test_search_api_missing_query(self):
        r = self.client.get("/api/search_api/search")
        self.assertEqual(r.status_code, 400)
        self.assertIn("error", r.get_json())

    # phase 3 tests for filtering and sorting
    # test 17: clinics filter & sorting
    def test_clinics_filter_and_sorting(self):
        # Filter by license_type=FQHC -> exactly one: c3
        r_filter = self.client.get("/api/clinics/?license_type=FQHC&page_size=10")
        self.assertEqual(r_filter.status_code, 200)
        body = r_filter.get_json()
        self.assertEqual(body["total"], 1)
        self.assertEqual(len(body["clinics"]), 1)
        self.assertEqual(body["clinics"][0]["clinic_license_type"], "FQHC")
        self.assertEqual(body["clinics"][0]["name"], "University of Texas, School of Nursing - Family Wellness Center")

        # Sort all Austin clinics by name desc -> University, Austin Regional Clinic, AIDS Services ...
        r_sort = self.client.get("/api/clinics/?city=Austin&sort_by_name=desc&page_size=10")
        self.assertEqual(r_sort.status_code, 200)
        b2 = r_sort.get_json()
        names = [c["name"] for c in b2["clinics"]]
        self.assertEqual(len(names), 3)
        self.assertEqual(names[0], "University of Texas, School of Nursing - Family Wellness Center")
        self.assertEqual(names[1], "Austin Regional Clinic - Anderson Mill")
        self.assertEqual(names[2], "AIDS Services of Austin - Moody Medical Clinic")

    # test 18: pharmacies filtering by zip and county
    def test_pharmacies_filter_by_zip_and_county(self):
        # zip filter: 770 -> Costco only
        r_zip = self.client.get("/api/pharmacies/?zip=770&page_size=10")
        self.assertEqual(r_zip.status_code, 200)
        bz = r_zip.get_json()
        self.assertEqual(bz["total"], 1)
        self.assertEqual(len(bz["pharmacies"]), 1)
        self.assertEqual(bz["pharmacies"][0]["name"], "Costco Pharmacy #1018")

        # county filter: 170 -> WALGREENS only
        r_cnty = self.client.get("/api/pharmacies/?county=170&page_size=10")
        self.assertEqual(r_cnty.status_code, 200)
        bc = r_cnty.get_json()
        self.assertEqual(bc["total"], 1)
        self.assertEqual(len(bc["pharmacies"]), 1)
        self.assertEqual(bc["pharmacies"][0]["name"], "WALGREENS #12165")

    # test 19: pharmacies sorting by name (asc/desc)
    def test_pharmacies_sorting_by_name(self):
        r_asc = self.client.get("/api/pharmacies/?sort_by_name=asc&page_size=10")
        self.assertEqual(r_asc.status_code, 200)
        ba = r_asc.get_json()
        asc_names = [p["name"] for p in ba["pharmacies"]]
        # Alphabetical: Costco, HEB, WALGREENS
        self.assertEqual(asc_names, ["Costco Pharmacy #1018", "HEB PHARMACY #094", "WALGREENS #12165"])

        r_desc = self.client.get("/api/pharmacies/?sort_by_name=desc&page_size=10")
        self.assertEqual(r_desc.status_code, 200)
        bd = r_desc.get_json()
        desc_names = [p["name"] for p in bd["pharmacies"]]
        self.assertEqual(desc_names, ["WALGREENS #12165", "HEB PHARMACY #094", "Costco Pharmacy #1018"])

    # test 20: services filtering by has_website and has_phone
    def test_services_filter_has_website_and_has_phone(self):
        # has_website -> only hs3 (others are "No website available")
        r_web = self.client.get("/api/services/?has_website=1&page_size=10")
        self.assertEqual(r_web.status_code, 200)
        bw = r_web.get_json()
        self.assertEqual(bw["total"], 1)
        self.assertEqual(len(bw["health_services"]), 1)
        self.assertEqual(bw["health_services"][0]["name"], "Clarksville Community Health Center")

        # has_phone -> hs1 and hs2 (hs3 is "No phone number listed")
        r_phone = self.client.get("/api/services/?has_phone=1&page_size=10")
        self.assertEqual(r_phone.status_code, 200)
        bp = r_phone.get_json()
        names = [s["name"] for s in bp["health_services"]]
        self.assertEqual(bp["total"], 2)
        self.assertCountEqual(names, ["Bastrop WIC Clinic", "Blackland Neighborhood Center"])

    # test 21: services sorting by name
    def test_services_sorting_by_name(self):
        r_asc = self.client.get("/api/services/?sort_by_name=asc&page_size=10")
        self.assertEqual(r_asc.status_code, 200)
        ba = r_asc.get_json()
        asc_names = [s["name"] for s in ba["health_services"]]
        self.assertEqual(asc_names, ["Bastrop WIC Clinic", "Blackland Neighborhood Center", "Clarksville Community Health Center"])

        r_desc = self.client.get("/api/services/?sort_by_name=desc&page_size=10")
        self.assertEqual(r_desc.status_code, 200)
        bd = r_desc.get_json()
        desc_names = [s["name"] for s in bd["health_services"]]
        self.assertEqual(desc_names, ["Clarksville Community Health Center", "Blackland Neighborhood Center", "Bastrop WIC Clinic"])
    

if __name__ == "__main__":
    unittest.main()