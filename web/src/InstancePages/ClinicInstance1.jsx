import { Container, Row, Col, Card, Button, Table, ListGroup, Carousel, Spinner } from 'react-bootstrap';
import './ClinicInstance1.css';
import clinicjson from "../clinics.sample.json";
import NavigationBar from '../NavigationBar';
import { useParams } from 'react-router-dom';
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from 'react';


export function ClinicInstance1() {

    const API_KEY = "AIzaSyAC-YDovcmfmt3ZyZ2A2NtsFwcmTZVEfgg";

    // routing stuff
    const navigate = useNavigate();
    const handleClick = (path) => {
        navigate(path);
    };
    const serviceLink = "/services";
    const pharmacyLink = "/pharmacies";

    const handleViewService = (id) => navigate(`/service/${id}`);
    const handleViewPharmacy = (id) => navigate(`/pharmacy/${id}`);

    // clinic json info
    const { id } = useParams();

    const [clinic, setClinic] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [fullAddress, setFullAddress] = useState('');

    // Fetch clinic data
    useEffect(() => {
        const fetchClinic = async () => {
            try {
                const res = await fetch(`http://localhost:8080/api/clinics/${id}`);
                if (!res.ok) throw new Error("Failed to fetch clinic");
                const data = await res.json();
                setClinic(data);
                
                // Construct full address
                if (data.address) {
                    const address = `${data.address}, ${data.clinic_city}, ${data.clinic_state} ${data.clinic_zip}`;
                    setFullAddress(address);
                }
            } catch (err) {
                console.error("Error fetching clinic:", err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchClinic();
    }, [id]);

    if (loading) return <div className="text-center mt-5"><Spinner animation="border" /></div>;
    if (error) return <div className="text-danger text-center mt-5">Error: {error}</div>;
    if (!clinic) return <div className="text-center mt-5">Clinic not found</div>;

    // Maps Embed API URL (unlimited requests!)
    const mapEmbedUrl = `https://www.google.com/maps/embed/v1/place?key=${API_KEY}&q=${encodeURIComponent(fullAddress)}&zoom=15`;
    
    // Street View Static API URL (cheaper than interactive)
    const streetViewUrl = `https://maps.googleapis.com/maps/api/streetview?size=600x400&location=${encodeURIComponent(fullAddress)}&key=${API_KEY}`;

    return (
        <>
            <NavigationBar />
            <div className="clinic-instance">
                <Container className="mt-4">
                    <Row className="g-4">
                        {/* Main Information */}
                        <Col lg={8}>
                            <Card className="mb-4">
                                <Card.Body>
                                    <Card.Title as="h2" className="clinic-title">{clinic.name}</Card.Title>

                                    <h5>Address</h5>
                                    <p className="text-muted">{clinic.address}</p>

                                    <h5>City</h5>
                                    <p className="text-muted">{clinic.clinic_city}</p>

                                    <h5>State</h5>
                                    <p className="text-muted">{clinic.clinic_state}</p>

                                    <h5>Zip</h5>
                                    <p className="text-muted">{clinic.clinic_zip}</p>

                                    <h5>License Type</h5>
                                    <p className="text-muted">{clinic.clinic_license_type}</p>
                                </Card.Body>
                            </Card>

                            {/* Map and Street View Side by Side */}
                            {fullAddress && (
                                <Row className="g-3">
                                    <Col md={6}>
                                        <Card className="mb-4">
                                            <Card.Header>
                                                <h5 className="mb-0">Location Map</h5>
                                            </Card.Header>
                                            <Card.Body className="p-0">
                                                <iframe
                                                    width="100%"
                                                    height="400"
                                                    style={{ border: 0 }}
                                                    loading="lazy"
                                                    allowFullScreen
                                                    referrerPolicy="no-referrer-when-downgrade"
                                                    src={mapEmbedUrl}
                                                    title={`Map of ${clinic.name}`}
                                                />
                                            </Card.Body>
                                        </Card>
                                    </Col>
                                    <Col md={6}>
                                        <Card className="mb-4">
                                            <Card.Header>
                                                <h5 className="mb-0">Street View</h5>
                                            </Card.Header>
                                            <Card.Body className="p-0">
                                                <img
                                                    src={streetViewUrl}
                                                    alt={`Street view of ${clinic.name}`}
                                                    style={{ width: '100%', height: '400px', objectFit: 'cover' }}
                                                />
                                            </Card.Body>
                                        </Card>
                                    </Col>
                                </Row>
                            )}
                        </Col>

                        {/* Connected Services & Pharmacies - Currently commented out */}
                    </Row>
                </Container>
            </div>
        </>
    );
}

export default ClinicInstance1;