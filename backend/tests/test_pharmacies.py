def test_list_pharmacies_basic(client, seed_data):
    resp = client.get("/pharmacies/")
    assert resp.status_code == 200
    body = resp.get_json()
    assert set(body.keys()) == {"pharmacies", "total", "page", "page_size"}
    assert body["total"] == 2
    assert len(body["pharmacies"]) == 2