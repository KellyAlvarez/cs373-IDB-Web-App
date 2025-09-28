import { Container, Row, Col, Card, ListGroup, Button } from 'react-bootstrap';
import './HealthServiceInstance1.css';
import NavigationBar from '../NavigationBar';
import { useParams } from 'react-router-dom';


export function HealthServiceInstance1() {

    const { id } = useParams() 

    const service1 = {
        id: 1,
        serviceType: "Mental Health Counseling",
        eligibility: "All ages, All genders",
        locations: ["East Austin Wellness Center", "Downtown Behavioral Health Unit"],
        cost: "$25/session with sliding scale options",
        deliveryModes: ["In-Person", "Telehealth", "Mobile Unit"],
        distance: "Within 10 miles",
        connectedPharmacies: ["CVS Pharmacy (1.2 mi)", "Oak Hill Meds (2.5 mi)"],
        connectedClinics: ["Austin Community Health Center", "Southside Family Clinic"],
        connnectedClinicsIndexes: [0, 1],
        image: "https://images.unsplash.com/photo-1573497491208-6b1acb260507?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    };

    const services = [service1] 

    const service = services[id]


    return (
        <>
            <NavigationBar />
            <div className="health-service-instance">
                <Container className="mt-4">
                    <Row className="g-4">
                        {/* Main Info */}
                        <Col lg={8}>
                            <Card className="service-card mb-4" style={{ width: '700px', height: '800px' }}>
                                <Card.Img
                                    variant="top"
                                    src={service.image}
                                    alt={service.serviceType}
                                    className="service-image"
                                />
                                <Card.Body>
                                    <Card.Title className="service-title">{service.serviceType}</Card.Title>

                                    <h5>Eligibility</h5>
                                    <p className="text-muted">{service.eligibility}</p>

                                    <h5>Locations</h5>
                                    <p className="text-muted">{service.locations.join(", ")}</p>

                                    <h5>Cost</h5>
                                    <p className="text-muted">{service.cost}</p>

                                    <h5>Delivery Modes</h5>
                                    <p className="text-muted">{service.deliveryModes.join(", ")}</p>

                                    <h5>Distance</h5>
                                    <p className="text-muted">{service.distance}</p>
                                </Card.Body>
                            </Card>
                        </Col>

                        <Col lg={4}>
                            {/* Connected Clinics */}
                            <Card className="mb-4">
                                <Card.Header className="connected-header">
                                    <h5 className="mb-0">Clinics Offering This Service</h5>
                                </Card.Header>
                                <ListGroup variant="flush">
                                    {service.connectedClinics.map((clinic, i) => (
                                        <ListGroup.Item
                                            key={i}
                                            className="connected-item d-flex justify-content-between align-items-center"
                                        >
                                            <span>{clinic}</span>
                                            <Button size="sm" variant="light">View</Button>
                                        </ListGroup.Item>
                                    ))}
                                </ListGroup>
                            </Card>

                            {/* Connected Pharmacies */}
                            <Card>
                                <Card.Header className="connected-header">
                                    <h5 className="mb-0">Pharmacies offering prescriptions</h5>
                                </Card.Header>
                                <ListGroup variant="flush">
                                    {service.connectedPharmacies.map((pharmacy, i) => (
                                        <ListGroup.Item
                                            key={i}
                                            className="connected-item d-flex justify-content-between align-items-center"
                                        >
                                            <span>{pharmacy}</span>
                                            <Button size="sm" variant="light">View</Button>
                                        </ListGroup.Item>
                                    ))}
                                </ListGroup>
                            </Card>
                        </Col>
                    </Row>

                    {/* Embedded Video */}
                    <Card className="mb-4">
                        <Card.Header>
                            <Card.Title className="service-title">Learn More About This Service</Card.Title>
                        </Card.Header>
                        <Card.Body className="p-0">
                            <div className="video-container">
                                <iframe
                                    width="100%"
                                    height="315"
                                    src="https://www.youtube.com/embed/fvYRjJ45IBY?si=iHAggNT8dACi43Dg"
                                    title="Educational video about mental health counseling"
                                    frameBorder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                ></iframe>
                            </div>
                        </Card.Body>
                    </Card>
                </Container>
            </div>
        </>
    );
}

export default HealthServiceInstance1;
