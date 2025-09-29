import { Container, Row, Col, Card, Button, Table, ListGroup, Carousel } from 'react-bootstrap';
import './ClinicInstance1.css';
import clinicjson from "../clinics.sample.json";
import NavigationBar from '../NavigationBar';
import { useParams } from 'react-router-dom';
import { useNavigate } from "react-router-dom";


export function ClinicInstance1() {

    // routing stuff
    const navigate = useNavigate();
    const handleClick = (path) => {
        navigate(path);
    };
    const serviceLink = "/services"
    const pharmacyLink = "/pharmacies"

    const handleViewService = (id) => navigate(`/service/${id}`);
    const handleViewPharmacy = (id) => navigate(`/pharmacy/${id}`);

    // clinic json info
    const { id } = useParams()
    const clinicData = clinicjson[id];
    if (!clinicData) { // handle invalid id
        return <div>Clinic not found</div>;
    }

    // temp clinic info
    const clinic = {
        ...clinicData,
    };


    return (
        <>
            <NavigationBar />
            <div className="clinic-instance">
                <Container className="mt-4">
                    <Row className="g-4">
                        {/* Main Information */}
                        <Col lg={8}>
                            <Card className="mb-4">
                                <Carousel interval={4000} pause="hover">
                                    {clinic.images.map((imgUrl, index) => (
                                        <Carousel.Item key={index}>
                                            <img
                                                className="w-100 clinic-image"
                                                src={imgUrl}
                                                alt={`Slide ${index + 1}`}
                                            />
                                        </Carousel.Item>
                                    ))}
                                </Carousel>
                                <Card.Body>
                                    <Card.Title as="h2" className="clinic-title">{clinic.name}</Card.Title>

                                    <h5>Location</h5>
                                    <p className="text-muted">{clinic.address}</p>

                                    <h5>Hours</h5>
                                    <p className="text-muted">{clinic.hours}</p>

                                    <h5>Faculty</h5>
                                    <p className="text-muted">{clinic.faculty.join(', ')}</p>

                                    <h5>Insurance Accepted</h5>
                                    <p className="text-muted">{clinic.insurancesAccepted.join(', ')}</p>

                                    <h5>Appointments</h5>
                                    <p className="text-muted">{clinic.appointments}</p>

                                    <h5>Contact</h5>
                                    <p className="text-muted">{clinic.contactInfo}</p>

                                    <h5>Specialties</h5>
                                    <p className="text-muted">{clinic.specialties.join(', ')}</p>
                                </Card.Body>
                            </Card>

                            {/* Faculty Image */}
                            <Card className="mb-4">
                                <Card.Header>
                                    <h5 className="mb-0">Medical Staff</h5>
                                </Card.Header>
                                <Card.Body>
                                    <Row className="align-items-center">
                                        <Col md={4}>
                                            <img
                                                src={clinic.facultyImage}
                                                className="faculty-image"
                                                alt="Medical Staff"
                                            />
                                        </Col>
                                        <Col md={8}>
                                            <p><strong>Our experienced medical team:</strong></p>
                                            <p>{clinic.faculty.join(", ")}</p>
                                        </Col>
                                    </Row>
                                </Card.Body>
                            </Card>

                            {/* Map */}
                            <Card>
                                <Card.Header>
                                    <h5 className="mb-0">Location Map</h5>
                                </Card.Header>
                                <Card.Body className="p-0">
                                    <div className="map-container">
                                        <iframe
                                            src={clinic.mapUrl}
                                            width="100%"
                                            height="300"
                                            style={{ border: 0 }}
                                            allowFullScreen=""
                                            loading="lazy"
                                            referrerPolicy="no-referrer-when-downgrade"
                                            title={`Map location of ${clinic.name}`}
                                        />
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>

                        {/* Connected Services & Pharmacies */}
                        <Col lg={4}>
                            {/* Connected Health Services */}
                            <Card className="mb-4">
                                <Card.Header className="services-header">
                                    <h5 className="mb-0">Related Health Services</h5>
                                </Card.Header>
                                <ListGroup variant="flush">
                                    {clinic.connectedServices.map((service, index) => (
                                        <ListGroup.Item key={index} className="justify-content-between align-items-center">
                                            <span>{service.name}</span>
                                            <Button onClick={() => handleViewService(service.id)} size="sm" variant="light">View</Button>
                                        </ListGroup.Item>
                                    ))}
                                </ListGroup>
                                <Button onClick={() => handleClick(serviceLink)} variant="dark" size="sm" className="rounded-pill">
                                    Learn More
                                </Button>
                            </Card>

                            {/* Connected Pharmacies */}
                            <Card className="mb-4">
                                <Card.Header className="pharmacy-header">
                                    <h5 className="mb-0">Partner Pharmacies</h5>
                                </Card.Header>
                                <ListGroup variant="flush">
                                    {clinic.connectedPharmacies.map((pharmacy, index) => (
                                        <ListGroup.Item key={index} className="justify-content-between align-items-center">
                                            <span>{pharmacy.name}</span>
                                            <Button onClick={() => handleViewPharmacy(pharmacy.id)} size="sm" variant="light">View</Button>
                                        </ListGroup.Item>
                                    ))}
                                </ListGroup>
                                <Button onClick={() => handleClick(pharmacyLink)} variant="dark" size="sm" className="rounded-pill">
                                    Learn More
                                </Button>
                            </Card>
                        </Col>
                    </Row>

                    {/* Additional Information Table */}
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
                                                <td><strong>Clinic Name</strong></td>
                                                <td>{clinic.name}</td>
                                            </tr>
                                            <tr>
                                                <td><strong>Address</strong></td>
                                                <td>{clinic.address}</td>
                                            </tr>
                                            <tr>
                                                <td><strong>Operating Hours</strong></td>
                                                <td>{clinic.hours}</td>
                                            </tr>
                                            <tr>
                                                <td><strong>Distance</strong></td>
                                                <td>{clinic.distance}</td>
                                            </tr>
                                            <tr>
                                                <td><strong>Medical Faculty</strong></td>
                                                <td>{clinic.faculty}</td>
                                            </tr>
                                            <tr>
                                                <td><strong>contactInfo Number</strong></td>
                                                <td>{clinic.contactInfo}</td>
                                            </tr>
                                            <tr>
                                                <td><strong>Appointment Info</strong></td>
                                                <td>{clinic.appointments}</td>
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

export default ClinicInstance1;