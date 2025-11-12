import ModelGrid from "./ModelGrid.jsx";
import pharmacies from "./pharmacies.sample.json";
import NavigationBar from "./NavigationBar.jsx"
import { useEffect, useState } from "react";
import axios from "axios";
import PaginationComponent from "./PaginationComponent.jsx";
import { useNavigate } from "react-router-dom";
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import DropdownButton from 'react-bootstrap/DropdownButton';
import Dropdown from 'react-bootstrap/Dropdown';

export default function PharmaciesPage() {
  const pharmacyLink = "/pharmacy"
  const navigate = useNavigate();

  const [pharmacies, setPharmacies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [num_pages, setNumpages] = useState(1);
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState("");

  const [county, setCounty] = useState("");
  const [zip, setZip] = useState("");
  const [state, setState] = useState("");
  const [delivers, setDelivers] = useState("");
  const [medicaid, setMedicaid] = useState(""); 
  const [sortByName, setSortByName] = useState(false);

  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const yes_no = ["All", "Yes", "No"] 


  const columns = [
    { render: (it) => <>Pharmacy Name: {it.pharmacy_name}</> },
    { render: (it) => <>Address: {it.pharmacy_address}</> },
    { render: (it) => <>Zip Code: {it.pharmacy_zip}</> },
    { render: (it) => <>County: {it.pharmacy_county}</> },
    { render: (it) => <>Delivers: {it.pharmacy_delivers}</> },
    { render: (it) => <>Medicaid: {it.pharmacy_medicaid}</> }
  ];

  const handleSave = async () => {
        setLoading(true);
        try {
            // build query params dynamically
            const params = {};
            if (county) params.county = county;
            if (zip) params.zip = zip;
            if (delivers && delivers != "All") {
                params.delivers = delivers;
            } 
            if (medicaid && medicaid != "All") {
                params.medicaid = medicaid;
            } 
            if (sortByName) params.sort_by_name = "asc"; // or "desc", your choice
            setPage(1); 
            params.page = page; 

            const response = await axios.get("http://localhost:8080/api/pharmacies/", { params });
            setPharmacies(response.data.pharmacies || []);
            setNumpages(response.data.num_pages)

            handleClose(); // close modal after fetch
        } catch (error) {
            console.error("Error fetching clinics:", error);
        } finally {
            setLoading(false); 
        }
    };

  useEffect(() => {
    async function fetchPharmacies() {
      try {
        const response = await axios.get(`http://localhost:8080/api/pharmacies?page=${page}`);
        setPharmacies(response.data.pharmacies || []);
        setNumpages(response.data.num_pages)
        console.log(response)
      } catch (err) {
        setError(err.response?.data?.error || err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchPharmacies();
  }, [page]);


  const handleSearch = (e) => {
        e.preventDefault();
        if (searchInput.trim()) {
            navigate(`/searchmodel?q=${encodeURIComponent(searchInput)}&type=pharmacies`);
        }
    };

  return (
    <>
      <
        NavigationBar
      />

      <div className="bg-primary text-white py-4 mb-4 text-center rounded" style={{ marginTop: "30px" }}>
        <h1 className="mb-0">Pharmacies</h1>
        <p className="mb-0">Locate pharmacies that provide affordable prescriptions and convenient delivery options</p>
      </div>

      <div className="mb-4">
          <form onSubmit={handleSearch} className="d-flex gap-2">
                  <input
                  type="text"
                  className="form-control"
                  placeholder="Search pharmacies..."
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                />
                <button type="submit" className="btn btn-primary" style={{ minWidth: "100px" }}>
                  Search
                </button>
          </form>
      </div>

      <div className="mb-4">
        <form className="d-flex gap-2">

          <button type="button" onClick={handleShow} className="btn btn-primary" style={{ minWidth: "100px" }}>
              Apply Filters
          </button>
        </form>
      </div>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Filters</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <form className="gap-2 d-flex flex-column">
              <h5>Enter Zip</h5>
              <input
                type="text"
                className="form-control"
                value={zip}
                onChange={(e) => setZip(e.target.value)}
              />

              <h5>Enter County</h5>
              <input
                type="text"
                className="form-control"
                value={county}
                onChange={(e) => setCounty(e.target.value)}
              />

              <h5>Offers Delivery</h5>
              <DropdownButton
                  id="dropdown-basic-button"
                  title={delivers || "All"}
                  onSelect={(value) => setDelivers(value)}
                >
                  {yes_no.map((type) => (
                    <Dropdown.Item key={type} eventKey={type}>
                      {type}
                    </Dropdown.Item>
                    ))}
              </DropdownButton>

              <h5>Offers Medicaid</h5>
              <DropdownButton
                  id="dropdown-basic-button"
                  title={medicaid || "All"}
                  onSelect={(value) => setMedicaid(value)}
                >
                  {yes_no.map((type) => (
                    <Dropdown.Item key={type} eventKey={type}>
                      {type}
                    </Dropdown.Item>
                    ))}
              </DropdownButton>

              <Form.Check
                type="switch"
                id="custom-switch"
                label="Sort by name"
                checked={sortByName}
                onChange={(e) => setSortByName(e.target.checked)}
                />
            </form>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>
                Close
            </Button>
            <Button variant="primary" onClick={handleSave}>
                Save Changes
            </Button>
          </Modal.Footer>
        </Modal>

      <ModelGrid
        title="Pharmacies"
        totalLabel="Pharmacies"
        items={pharmacies}
        columns={columns}
        instanceBasePath={pharmacyLink}
        note=""
      />

      <PaginationComponent
        currentPage={page}
        totalPages={num_pages}
        onPageChange={setPage}
      />

    </>
  );
}