import ModelGrid from "./ModelGrid.jsx";
// import services from "./services.sample.json";
import NavigationBar from "./NavigationBar.jsx"
import { useEffect, useState } from "react";
import axios from "axios";
import PaginationComponent from "./PaginationComponent.jsx";
import { useNavigate } from "react-router-dom";
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';


export default function ServicesPage() {

    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [num_pages, setNumpages] = useState(1);
    const [page, setPage] = useState(1);
    const [searchInput, setSearchInput] = useState("");

    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    const serviceLink = "/service"
    const navigate = useNavigate();

    const [zip, setZip] = useState("");
    const [hasHours, setHasHours] = useState(false);
    const [hasWebsite, setHasWebsite] = useState(false);
    const [hasPhone, setHasPhone] = useState(false);
    const [sortByName, setSortByName] = useState(false);

    {/* 
        id: Mapped[int] = mapped_column(Integer, primary_key=True)
        facility_name: Mapped[str] = mapped_column(String(200))
        street_address: Mapped[dict] = mapped_column(JSON)
        zip_code: Mapped[str] = mapped_column(String(20))
        hours: Mapped[str] = mapped_column(String(450))
        website: Mapped[str] = mapped_column(String(255))
        phone_number: Mapped[str] = mapped_column(String(50)) 
    */}

    const handleSave = async () => {
        setLoading(true);
        try {
            // build query params dynamically
            const params = {};
            if (zip) params.zip = zip;
            if (sortByName) params.sort_by_name = "asc"; // or "desc", your choice
            if (hasPhone) params.has_phone = "true"
            if (hasWebsite) params.has_website = "true"
            if (hasHours) params.has_hours = "true"
            setPage(1); 
            params.page = page; 

            const response = await axios.get("http://localhost:8080/api/services/", { params });
            setServices(response.data.health_services || []);
            setNumpages(response.data.num_pages)
            handleClose(); // close modal after fetch
        } catch (error) {
            console.error("Error fetching clinics:", error);
        } finally {
            setLoading(false); 
        }
    };

    const columns = [
        { render: (it) => <>Facility Name: {it.name}</> },
        { render: (it) => {
            let address = "N/A";
            try {
                const parsed = JSON.parse(it.street_address); // parse street_address json
                const human = JSON.parse(parsed.human_address); // parse human_address json
                address = [human.address, human.city, human.state, human.zip].filter(Boolean).join(", ");
            } catch (err) {
                console.warn("Error parsing address:", err);
            }
            return <>Address: {address}</>;
          },
        },
        { render: (it) => <>Zip Code: {it.zip_code}</> },
        { render: (it) => <>Hours: {it.hours}</> },
        { render: (it) => {
            let url = null;
            try {
                const parsed = JSON.parse(it.website);
                url = parsed.url;
            } catch (err) {
                console.warn("Error parsing website:", err);
                url = it.website;
            }
            return url && url !== "No website available" ? <>Website: <a href={url} target="_blank" rel="noopener noreferrer">{url}</a></> : <>Website: N/A</>;
          }
        },
        { render: (it) => <>Phone Number: {it.phone_number}</> },
    ];


    useEffect(() => {
        async function fetchServices() {
            try {
                const response = await axios.get(`http://localhost:8080/api/services?page=${page}`);
                setServices(response.data.health_services || []);
                setNumpages(response.data.num_pages)
                console.log(response)
            } catch (err) {
                setError(err.response?.data?.error || err.message);
            } finally {
                setLoading(false);
            }
        }
        fetchServices();
    }, [page]);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchInput.trim()) {
            navigate(`/searchmodel?q=${encodeURIComponent(searchInput)}&type=services`);
        }
    };

    return (
        <>
            <
                NavigationBar
            />

            <div className="bg-primary text-white py-4 mb-4 text-center rounded" style={{ marginTop: "30px" }}>
                <h1 className="mb-0">Health Services</h1>
                <p className="mb-0">Discover community health programs and services tailored to your needs</p>
            </div>

            {loading && <p className="text-center">Loading...</p>}
            {error && <p className="text-center text-danger">{error}</p>}


            <div className="mb-4">
                <form onSubmit={handleSearch} className="d-flex gap-2">
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Search services..."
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

                        <Form.Check
                            type="switch"
                            id="custom-switch"
                            label="Provides Phone"
                            checked={hasPhone}
                            onChange={(e) => setHasPhone(e.target.checked)}
                        />

                        <Form.Check
                            type="switch"
                            id="custom-switch"
                            label="Provides Hours"
                            checked={hasHours}
                            onChange={(e) => setHasHours(e.target.checked)}
                        />

                        <Form.Check
                            type="switch"
                            id="custom-switch"
                            label="Provides Website"
                            checked={hasWebsite}
                            onChange={(e) => setHasWebsite(e.target.checked)}
                        />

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

            {!loading && !error && (
                <ModelGrid
                    title="Health Services"
                    totalLabel="Health Services"
                    items={services}
                    columns={columns}
                    instanceBasePath={serviceLink}
                    note=""
                />
            )}

                <PaginationComponent
                    currentPage={page}
                    totalPages={num_pages}
                    onPageChange={setPage}
                />


        </>
    );
}