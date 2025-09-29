import { Container, Row, Col, Card, Button, Table, ListGroup, Carousel } from 'react-bootstrap';
import './PharmacyInstance1.css';
import pharmaciesjason from "../pharmacies.sample.json";
import NavigationBar from '../NavigationBar';
import { useParams } from 'react-router-dom';
import { useNavigate } from "react-router-dom";

export function PharmacyInstance1() {

    // routing stuff
    const navigate = useNavigate();
    const handleClick = (path) => {
        navigate(path);
    };
    const serviceLink = "/services"
    const clincsLink = "/clinics"

    const handleViewClinic = (id) => navigate(`/clinic/${id}`);
    const handleViewService = (id) => navigate(`/service/${id}`);

    // pharmacy json info
    const { id } = useParams()
    const pharmacyData = pharmaciesjason[id];
    if (!pharmacyData) { // handle invalid id
        return <div>Pharmacy not found</div>;
    }

    // temp pharmacy info
    const pharmacy = {
        ...pharmacyData,
    };

    return (
        <>
            <NavigationBar />
            <div className="pharmacy-instance">
                <Container className="mt-4">
                    {/* Main Info */}
                    <Card className="mb-4" style={{ width: '1000px', height: '1000px' }}>
                        <Carousel interval={4000} pause="hover">
                            {pharmacy.images.map((imgUrl, index) => (
                                <Carousel.Item key={index}>
                                    <img
                                        className="w-100 pharmacy-image"
                                        src={imgUrl}
                                        alt={`Pharmacy Slide ${index + 1}`}
                                    />
                                </Carousel.Item>
                            ))}
                        </Carousel>
                        <Card.Body>
                            <Card.Title as="h2" className="pharmacy-title">{pharmacy.name}</Card.Title>

                            <h5>Location</h5>
                            <p className="text-muted">{pharmacy.address}</p>

                            <h5>Hours</h5>
                            <p className="text-muted">{pharmacy.hours}</p>

                            <h5>Pharmacists</h5>
                            <ul className="list-unstyled">
                                {pharmacy.pharmacists.map((pharmacist, i) => (
                                    <li key={i} className="text-muted">{pharmacist}</li>
                                ))}
                            </ul>

                            <h5>Insurance Accepted</h5>
                            <p className="text-muted">{pharmacy.insurancesAccepted.join(', ')}</p>

                            <h5>Delivery</h5>
                            <p className="text-muted">{pharmacy.deliveryAvailable.join(', ')}</p>

                            <h5>Contact</h5>
                            <p className="text-muted">{pharmacy.contactInfo}</p>
                        </Card.Body>
                    </Card>

                    <Row className="mt-4">
                        {/* Connected Clinics */}
                        <Col md={6}>
                            <Card className="mb-4">
                                <Card.Header className="clinic-header">
                                    <h5 className="mb-0">Connected Clinics</h5>
                                </Card.Header>
                                <ListGroup variant="flush">
                                    {pharmacy.connectedClinics.map((clinic, index) => (
                                        <ListGroup.Item
                                            key={index}
                                            className="connected-item d-flex justify-content-between align-items-center"
                                        >
                                            <span>{clinic.name}</span>
                                            <Button onClick={() => handleViewClinic(clinic.id)} variant="light" size="sm">
                                                View
                                            </Button>
                                        </ListGroup.Item>
                                    ))}
                                </ListGroup>
                                <Button onClick={() => handleClick(clincsLink)} variant="dark" size="sm" className="rounded-pill">
                                    Learn More
                                </Button>
                            </Card>
                        </Col>

                        {/* Connected Health Services */}
                        <Col md={6}>
                            <Card className="mb-4">
                                <Card.Header className="services-header">
                                    <h5 className="mb-0">Related Health Services</h5>
                                </Card.Header>
                                <ListGroup variant="flush">
                                    {pharmacy.connectedServices.map((service, index) => (
                                        <ListGroup.Item
                                            key={index}
                                            className="connected-item d-flex justify-content-between align-items-center"
                                        >
                                            <span>{service.name}</span>
                                            <Button onClick={() => handleViewService(service.id)} variant="light" size="sm">
                                                View
                                            </Button>
                                        </ListGroup.Item>
                                    ))}
                                </ListGroup>
                                <Button onClick={() => handleClick(serviceLink)} variant="dark" size="sm" className="rounded-pill">
                                    Learn More
                                </Button>
                            </Card>
                        </Col>
                    </Row>


                    {/* Map */}
                    <Card>
                        <Card.Header>
                            <h5 className="mb-0">Location Map</h5>
                        </Card.Header>
                        <Card.Body className="p-0">
                            <div className="map-container">
                                <iframe
                                    src={pharmacy.mapUrl}
                                    width="100%"
                                    height="300"
                                    style={{ border: 0 }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title={`Map location of ${pharmacy.name}`}
                                />
                            </div>
                        </Card.Body>
                    </Card>

                    {/* Info Table */}
                    <Row className="mt-5">
                        <Col>
                            <Card>
                                <Card.Header>
                                    <h5 className="mb-0">Detailed Information</h5>
                                </Card.Header>
                                <Card.Body>
                                    <Table striped bordered hover responsive>
                                        <tbody>
                                            <tr>
                                                <td><strong>Pharmacy Name</strong></td>
                                                <td>{pharmacy.name}</td>
                                            </tr>
                                            <tr>
                                                <td><strong>Address</strong></td>
                                                <td>{pharmacy.address}</td>
                                            </tr>
                                            <tr>
                                                <td><strong>Hours</strong></td>
                                                <td>{pharmacy.hours}</td>
                                            </tr>
                                            <tr>
                                                <td><strong>Distance</strong></td>
                                                <td>{pharmacy.distance}</td>
                                            </tr>
                                            <tr>
                                                <td><strong>Pharmacists</strong></td>
                                                <td>{pharmacy.pharmacists.join(', ')}</td>
                                            </tr>
                                            <tr>
                                                <td><strong>Phone</strong></td>
                                                <td>{pharmacy.contactInfo}</td>
                                            </tr>
                                            <tr>
                                                <td><strong>Insurance</strong></td>
                                                <td>{pharmacy.insurancesAccepted.join(', ')}</td>
                                            </tr>
                                        </tbody>
                                    </Table>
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
