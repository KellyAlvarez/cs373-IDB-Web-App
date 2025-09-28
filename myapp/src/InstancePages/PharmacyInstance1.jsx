import { Container, Row, Col, Card, Button, Table, ListGroup, Carousel } from 'react-bootstrap';
import './PharmacyInstance1.css';
import NavigationBar from '../NavigationBar';
import { useParams } from 'react-router-dom';

export function PharmacyInstance1() {

    const { id } = useParams() 

    const pharmacy1 = {
        id: 2,
        name: "East Austin Community Pharmacy",
        address: "2301 East 7th Street, Austin, TX 78702",
        hours: "Monday–Friday: 8:00 AM – 8:00 PM, Saturday: 9:00 AM – 6:00 PM, Sunday: Closed",
        deliveryAvailable: ["telehelp", "mobile", "inperson"],
        insurancesAccepted: ["Medicaid", "Medicare Part D", "Private Insurance", "Uninsured Welcome"],
        distance: "1.1 miles from your location",
        pharmacists: ["Dr. Emily Carter, PharmD", "Jonathan Lee, RPh"],
        contactInfo: "(512) 555-4321",
        connectedClinics: ["Austin Community Health Center", "East Austin Medical Group", "Austin Regional Clinic"],
        connectedServices: ["Diabetes Management", "Prenatal Care", "Hypertension Treatment"],
        images: [
            "https://images.unsplash.com/photo-1728196889259-a00cc04ed172?q=80&w=1330&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            "https://images.unsplash.com/photo-1642055514517-7b52288890ec?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            "https://images.unsplash.com/photo-1580281658223-9b93f18ae9ae?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        ],
        mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3445.123456789!2d-97.7234567!3d30.2654321!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDE1JzU1LjYiTiA5N8KwNDMnMjQuNCJX!5e0!3m2!1sen!2sus!4v1234567890123"
    };

    const pharmacies = [pharmacy1]
    const pharmacy = pharmacies[id]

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
                                            <span>{clinic}</span>
                                            <Button variant="light" size="sm">
                                                View Clinic
                                            </Button>
                                        </ListGroup.Item>
                                    ))}
                                </ListGroup>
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
                                            <span>{service}</span>
                                            <Button variant="light" size="sm">
                                                Learn More
                                            </Button>
                                        </ListGroup.Item>
                                    ))}
                                </ListGroup>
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
