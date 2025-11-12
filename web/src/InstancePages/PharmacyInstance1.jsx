import { Container, Row, Col, Card, Button, Table, ListGroup, Spinner } from 'react-bootstrap';
import NavigationBar from '../NavigationBar';
import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import './PharmacyInstance1.css';

export function PharmacyInstance1() {
    const API_KEY = "";
    const navigate = useNavigate();
    const { id } = useParams();

    const [pharmacy, setPharmacy] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [fullAddress, setFullAddress] = useState('');
    const [mapUrl, setMapUrl] = useState('');
    const [streetUrl, setStreetUrl] = useState(''); 

    const clinicsLink = "/clinics";
    const serviceLink = "/services";

    useEffect(() => {
        const fetchPharmacy = async () => {
            try {
                const res = await fetch(`http://localhost:8080/api/pharmacies/${id}`);
                if (!res.ok) throw new Error("Failed to fetch pharmacy");
                const res1 = await fetch(`http://localhost:8080/api/pharmacies/${id}/closest_clinics`);
                if (!res1.ok) throw new Error("Failed to fetch clinics");
                const res2 = await fetch(`http://localhost:8080/api/pharmacies/${id}/closest_services`);
                if (!res2.ok) throw new Error("Failed to fetch services");
                
                const data = await res.json();
                const data1 = await res1.json();
                const data2 = await res2.json();

                data.connectedClinics = data1.closest_clinics
                    ? Object.entries(data1.closest_clinics).map(([name, id]) => ({ name, id }))
                    : [];

                data.connectedServices = data2.closest_services
                    ? Object.entries(data2.closest_services).map(([name, id]) => ({ name, id }))
                    : [];

                setPharmacy(data);

                if (data.pharmacy_address) {
                    setFullAddress(data.pharmacy_address);

                    const mapRes = await fetch(`http://localhost:8080/api/extapi/maps?address=${encodeURIComponent(data.pharmacy_address)}`);
                    const streetRes = await fetch(`http://localhost:8080/api/extapi/street?address=${encodeURIComponent(data.pharmacy_address)}`);
                    const mapData = await mapRes.json();
                    const streetData = await streetRes.json();

                    setMapUrl(mapData.src);
                    setStreetUrl(streetData.src);
                }
            } catch (err) {
                console.error("Error fetching pharmacy:", err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchPharmacy();
    }, [id]);

    const handleViewClinic = (id) => navigate(`/clinic/${id}`);
    const handleViewService = (id) => navigate(`/service/${id}`);

    if (loading) return <div className="text-center mt-5"><Spinner animation="border" /></div>;
    if (error) return <div className="text-danger text-center mt-5">Error: {error}</div>;
    if (!pharmacy) return <div className="text-center mt-5">Pharmacy not found</div>;


    return (
        <>
            <NavigationBar />
            <div className="pharmacy-instance">
                <Container className="mt-4">
                    <Row className="g-4">
                        <Col lg={8}>
                            <Card className="mb-4">
                                <Card.Body>
                                    <Card.Title as="h2" className="mb-4">{pharmacy.pharmacy_name}</Card.Title>

                                    <h5>Address</h5>
                                    <p className="text-muted">{pharmacy.pharmacy_address}</p>

                                    <h5>Zip Code</h5>
                                    <p className="text-muted">{pharmacy.pharmacy_zip}</p>

                                    <h5>Phone Number</h5>
                                    <p className="text-muted">{pharmacy.pharmacy_phone_number}</p>

                                    <h5>County</h5>
                                    <p className="text-muted">{pharmacy.pharmacy_county}</p>

                                    <h5>Delivers</h5>
                                    <p className="text-muted">{pharmacy.pharmacy_delivers}</p>

                                    <h5>Medicaid</h5>
                                    <p className="text-muted">{pharmacy.pharmacy_medicaid}</p>
                                </Card.Body>
                            </Card>

                            <Card className="mb-4">
                                <Card.Header>
                                    <h5 className="mb-0">Detailed Information</h5>
                                </Card.Header>
                                <Card.Body>
                                    <Table striped bordered hover responsive>
                                        <tbody>
                                            <tr>
                                                <td><strong>Pharmacy Name</strong></td>
                                                <td>{pharmacy.pharmacy_name}</td>
                                            </tr>
                                            <tr>
                                                <td><strong>Address</strong></td>
                                                <td>{pharmacy.pharmacy_address}</td>
                                            </tr>
                                            <tr>
                                                <td><strong>Zip Code</strong></td>
                                                <td>{pharmacy.pharmacy_zip}</td>
                                            </tr>
                                            <tr>
                                                <td><strong>Phone Number</strong></td>
                                                <td>{pharmacy.pharmacy_phone_number}</td>
                                            </tr>
                                            <tr>
                                                <td><strong>County</strong></td>
                                                <td>{pharmacy.pharmacy_county}</td>
                                            </tr>
                                            <tr>
                                                <td><strong>Delivers</strong></td>
                                                <td>{pharmacy.pharmacy_delivers}</td>
                                            </tr>
                                            <tr>
                                                <td><strong>Medicaid</strong></td>
                                                <td>{pharmacy.pharmacy_medicaid}</td>
                                            </tr>
                                        </tbody>
                                    </Table>
                                </Card.Body>
                            </Card>

                            {mapUrl && (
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
                                                    title={`Map of ${pharmacy.pharmacy_name}`}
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
                                                    alt={`Street view of ${pharmacy.pharmacy_name}`}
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
                                    <h5 className="mb-0">Connected Clinics</h5>
                                </Card.Header>
                                <ListGroup variant="flush">
                                    {pharmacy.connectedClinics.map((clinic, index) => (
                                        <ListGroup.Item
                                            key={index}
                                            className="d-flex justify-content-between align-items-center"
                                        >
                                            <span>{clinic.name}</span>
                                            <Button onClick={() => handleViewClinic(clinic.id)} variant="outline-primary" size="sm">
                                                View
                                            </Button>
                                        </ListGroup.Item>
                                    ))}
                                </ListGroup>
                                <Card.Body>
                                    <Button onClick={() => navigate(clinicsLink)} variant="primary" size="sm" className="w-100">
                                        View All Clinics
                                    </Button>
                                </Card.Body>
                            </Card>

                            <Card>
                                <Card.Header>
                                    <h5 className="mb-0">Related Health Services</h5>
                                </Card.Header>
                                <ListGroup variant="flush">
                                    {pharmacy.connectedServices.map((service, index) => (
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
                        </Col>
                    </Row>
                </Container>
            </div>
        </>
    );
}

export default PharmacyInstance1;