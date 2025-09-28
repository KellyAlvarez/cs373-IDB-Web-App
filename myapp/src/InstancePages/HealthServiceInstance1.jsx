import { Container, Row, Col, Card, ListGroup, Button } from 'react-bootstrap';
import './HealthServiceInstance1.css';
import servicesjson from "../services.sample.json";
import NavigationBar from '../NavigationBar';
import { useParams } from 'react-router-dom';
import { useNavigate } from "react-router-dom";


export function HealthServiceInstance1() {

    // routing stuff
    const navigate = useNavigate();
    const handleClick = (path) => {
        navigate(path);
    };
    const clinicLink = "/clinics"
    const pharmacyLink = "/pharmacies"

    // service json info
    const { id } = useParams()
    const serviceData = servicesjson[id];
    if (!serviceData) { // handle invalid id
        return <div>Service not found</div>;
    }

    // temp service info
    const service = {
        ...serviceData,
    };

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
                                    alt={service.name}
                                    className="service-image"
                                />
                                <Card.Body>
                                    <Card.Title className="service-title">{service.name}</Card.Title>

                                    <h5>Eligibility</h5>
                                    <p className="text-muted">{service.eligibility}</p>

                                    <h5>Locations</h5>
                                    <p className="text-muted">{service.locations.join(", ")}</p>

                                    <h5>Cost</h5>
                                    <p className="text-muted">{service.cost_level}</p>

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
                                    src={service.video}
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
