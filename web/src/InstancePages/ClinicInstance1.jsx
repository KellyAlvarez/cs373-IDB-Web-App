import { Container, Row, Col, Card, Button, ListGroup, Spinner } from 'react-bootstrap';
import './ClinicInstance1.css';
import NavigationBar from '../NavigationBar';
import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

export function ClinicInstance1() {
    const API_KEY = "";
    const navigate = useNavigate();
    const { id } = useParams();

    const [clinic, setClinic] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [fullAddress, setFullAddress] = useState('');
    const [mapUrl, setMapUrl] = useState('');
    const [streetUrl, setStreetUrl] = useState(''); 

    const serviceLink = "/services";
    const pharmacyLink = "/pharmacies";
    const clinicsLink = "/clinics";

    useEffect(() => {
        const fetchClinic = async () => {
            try {
                const res = await fetch(`https://www.myhealthmatters.me/api/clinics/${id}`);
                if (!res.ok) throw new Error("Failed to fetch clinic");
                const res1 = await fetch(`https://www.myhealthmatters.me/api/clinics/${id}/closest_services`);
                if (!res1.ok) throw new Error("Failed to fetch services");
                const res2 = await fetch(`https://www.myhealthmatters.me/api/clinics/${id}/closest_pharmacies`);
                if (!res2.ok) throw new Error("Failed to fetch pharmacies");
                
                const data = await res.json();
                const data1 = await res1.json();
                const data2 = await res2.json();

                data.connectedServices = data1.closest_services
                    ? Object.entries(data1.closest_services).map(([name, id]) => ({ name, id }))
                    : [];

                data.connectedPharmacies = data2.closest_pharmacies
                    ? Object.entries(data2.closest_pharmacies).map(([name, id]) => ({ name, id }))
                    : [];

                setClinic(data);
                
                if (data.address) {
                    const mapRes = await fetch(`https://www.myhealthmatters.me/api/extapi/?address=${encodeURIComponent(data.address)}`);
                    const streetRes = await fetch(`https://www.myhealthmatters.me/api/extapi/street?address=${encodeURIComponent(data.address)}`);
                    const mapData = await mapRes.json();
                    const streetData = await streetRes.json();

                    setMapSrc(mapData.src);
                    setStreetSrc(streetData.src);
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

    const handleViewService = (id) => navigate(`/service/${id}`);
    const handleViewPharmacy = (id) => navigate(`/pharmacy/${id}`);

    if (loading) return <div className="text-center mt-5"><Spinner animation="border" /></div>;
    if (error) return <div className="text-danger text-center mt-5">Error: {error}</div>;
    if (!clinic) return <div className="text-center mt-5">Clinic not found</div>;

    // const mapEmbedUrl = `https://www.google.com/maps/embed/v1/place?key=${API_KEY}&q=${encodeURIComponent(fullAddress)}&zoom=15`;
    // const streetViewUrl = `https://maps.googleapis.com/maps/api/streetview?size=600x400&location=${encodeURIComponent(fullAddress)}&key=${API_KEY}`;

    return (
        <>
            <NavigationBar />
            <div className="clinic-instance">
                <Container className="mt-4">
                    <Row className="g-4">
                        <Col lg={8}>
                            <Card className="mb-4">
                                <Card.Body>
                                    <Card.Title as="h2" className="mb-4">{clinic.name}</Card.Title>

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

                            {fullAddress && (
                                <Row className="g-3">
                                    <Col md={6}>
                                        <Card>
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
                                                    src={mapUrl}
                                                    title={`Map of ${clinic.name}`}
                                                />
                                            </Card.Body>
                                        </Card>
                                    </Col>
                                    <Col md={6}>
                                        <Card>
                                            <Card.Header>
                                                <h5 className="mb-0">Street View</h5>
                                            </Card.Header>
                                            <Card.Body className="p-0">
                                                <img
                                                    src={streetUrl}
                                                    alt={`Street view of ${clinic.name}`}
                                                    style={{ width: '100%', height: '400px', objectFit: 'cover' }}
                                                />
                                            </Card.Body>
                                        </Card>
                                    </Col>
                                </Row>
                            )}
                        </Col>

                        <Col lg={4}>
                            <Card className="mb-3">
                                <Card.Header>
                                    <h5 className="mb-0">Related Services</h5>
                                </Card.Header>
                                <ListGroup variant="flush">
                                    {clinic.connectedServices.map((service, index) => (
                                        <ListGroup.Item
                                            key={index}
                                            className="d-flex justify-content-between align-items-center"
                                        >
                                            <span>{service.name}</span>
                                            <Button onClick={() => handleViewService(service.id)} variant="outline-primary" size="sm">
                                                View
                                            </Button>
                                        </ListGroup.Item>
                                    ))}
                                </ListGroup>
                                <Card.Body>
                                    <Button onClick={() => navigate(serviceLink)} variant="primary" size="sm" className="w-100">
                                        View All Services
                                    </Button>
                                </Card.Body>
                            </Card>

                            <Card>
                                <Card.Header>
                                    <h5 className="mb-0">Related Pharmacies</h5>
                                </Card.Header>
                                <ListGroup variant="flush">
                                    {clinic.connectedPharmacies.map((pharmacy, index) => (
                                        <ListGroup.Item
                                            key={index}
                                            className="d-flex justify-content-between align-items-center"
                                        >
                                            <span>{pharmacy.name}</span>
                                            <Button onClick={() => handleViewPharmacy(pharmacy.id)} variant="outline-primary" size="sm">
                                                View
                                            </Button>
                                        </ListGroup.Item>
                                    ))}
                                </ListGroup>
                                <Card.Body>
                                    <Button onClick={() => navigate(pharmacyLink)} variant="primary" size="sm" className="w-100">
                                        View All Pharmacies
                                    </Button>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Container>
            </div>
        </>
    );
}

export default ClinicInstance1;