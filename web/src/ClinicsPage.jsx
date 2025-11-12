import ModelGrid from "./ModelGrid.jsx";
import clinics from "./clinics.sample.json";
import "./ModelPages.css";
import NavigationBar from "./NavigationBar.jsx"
import { useEffect, useState } from "react";
import axios from "axios";
import PaginationComponent from "./PaginationComponent.jsx";
import { useNavigate } from "react-router-dom";
import Dropdown from 'react-bootstrap/Dropdown';

import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { Filter } from "lucide-react";
import Form from 'react-bootstrap/Form';
import DropdownButton from 'react-bootstrap/DropdownButton';


export default function ClinicsPage() {
    const clinicLink = "/clinic"
    const navigate = useNavigate();

    const [clinics, setClinics] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [num_pages, setNumpages] = useState(1);
    const [page, setPage] = useState(1);
    const [searchInput, setSearchInput] = useState("");

    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    const [city, setCity] = useState("");
    const [zip, setZip] = useState("");
    const [state, setState] = useState("");
    const [licenseType, setLicenseType] = useState("");
    const [sortByName, setSortByName] = useState(false);


    const license_types = ["All", "HIV/STD", "Private", "FQHC", "N/A", "Other", "Drug"]

    const columns = [
        { render: (it) => <>Clinic Name: {it.name}</> },
        { render: (it) => <>City: {it.clinic_city}</> },
        { render: (it) => <>State: {it.clinic_state}</> },
        { render: (it) => <>Zip Code: {it.clinic_zip}</> },
        { render: (it) => <>License Type: {it.clinic_license_type}</> }
    ];

    const handleSave = async () => {
        setLoading(true);
        try {
            // build query params dynamically
            const params = {};
            if (city) params.city = city;
            if (zip) params.zip = zip;
            if (state) params.state = state;
            if (licenseType && licenseType != "All") {
                params.license_type = licenseType;
            } 
            if (sortByName) params.sort_by_name = "asc"; // or "desc", your choice
            setPage(1); 
            params.page = page; 

            const response = await axios.get("http://localhost:8080/api/clinics/", { params });
            setClinics(response.data.clinics || []);
            setNumpages(response.data.num_pages)

            handleClose(); // close modal after fetch
        } catch (error) {
            console.error("Error fetching clinics:", error);
        } finally {
            setLoading(false); 
        }
    };

    useEffect(() => {
        async function fetchClinics() {
            setLoading(true);
            try {
                const response = await axios.get(`http://localhost:8080/api/clinics?page=${page}`);
                setClinics(response.data.clinics || []);
                setNumpages(response.data.num_pages)
                console.log(response)
            } catch (err) {
                setError(err.response?.data?.error || err.message);
            } finally {
                setLoading(false);
            }
        }
        fetchClinics();
    }, [page]);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchInput.trim()) {
            navigate(`/searchmodel?q=${encodeURIComponent(searchInput)}&type=clinics`);
        }
    };

    return (
        <>
            <NavigationBar />

            <div className="bg-primary text-white py-4 mb-4 text-center rounded" style={{ marginTop: "30px" }}>
                <h1 className="mb-0">Clinics</h1>
                <p className="mb-0">Find nearby low-cost clinics offering primary care and specialist appointments</p>
            </div>

            <div className="mb-4">
                <form onSubmit={handleSearch} className="d-flex gap-2">
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Search clinics..."
                        value={searchInput}
                        onChange={(e) => setSearchInput(e.target.value)}
                    />
                    <button type="submit" onClick={handleShow} className="btn btn-primary" style={{ minWidth: "100px" }}>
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
                        <h5>Enter City</h5>
                        <input
                            type="text"
                            className="form-control"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                        />

                        <h5>Enter Zip</h5>
                        <input
                            type="text"
                            className="form-control"
                            value={zip}
                            onChange={(e) => setZip(e.target.value)}
                        />

                        <h5>Enter State</h5>
                        <input
                            type="text"
                            className="form-control"
                            value={state}
                            onChange={(e) => setState(e.target.value)}
                        />

                        <h5>License Type</h5>
                        <DropdownButton
                            id="dropdown-basic-button"
                            title={licenseType || "All"}
                            onSelect={(value) => setLicenseType(value)}
                        >
                        {license_types.map((type) => (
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
                title="Clinics"
                totalLabel="Clinics"
                items={clinics}
                columns={columns}
                instanceBasePath={clinicLink}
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