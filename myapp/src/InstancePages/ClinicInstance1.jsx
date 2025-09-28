import { Container, Row, Col, Card, Button, Table, ListGroup, Carousel } from 'react-bootstrap';
import './ClinicInstance1.css';
import NavigationBar from '../NavigationBar';
import { useParams } from 'react-router-dom';


export function ClinicInstance1() {

    const { id } = useParams() 
    // temp clinic info
    const clinic1 = {
        id: 1,
        name: "Austin Community Health Center",
        address: "1823 East 12th Street, Austin, TX 78702",
        hours: "Monday-Friday: 7:00 AM - 7:00 PM, Saturday: 8:00 AM - 5:00 PM",
        faculty: ["Dr. Maria Rodriguez (Family Medicine)", "Dr. James Chen (Internal Medicine)"],
        insurancesAccepted: ["Medicaid", "Medicare", "CHIP", "Uninsured Welcome"],
        appointments: "Same-day appointments available, Walk-ins accepted",
        distance: "2.3 miles from your location",
        contactInfo: "(512) 978-9015",
        specialties: ["Primary Care", "Pediatrics", "Women's Health", "Behavioral Health"],
        images: [
            "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?q=80&w=1173&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGluaWMlMjBidWlsZGluZ3xlbnwwfHx8fDE3MDk2NzY4MDB8MA&ixlib=rb-4.1.0&q=80&w=600",
            "https://images.unsplash.com/photo-1679496124845-ac6957c8bffd?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        ],
        mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3445.123456789!2d-97.7234567!3d30.2654321!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDE1JzU1LjYiTiA5N8KwNDMnMjQuNCJX!5e0!3m2!1sen!2sus!4v1234567890123",
        connectedServices: ["Immunizations", "Physical Therapy", "Mental Health Counseling"],
        connectedPharmacies: ["CVS Pharmacy (0.5 mi)", "Walgreens (0.8 mi)"],
        facultyImage: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N0b3IlMjBwb3J0cmFpdHxlbnwwfHx8fDE3MDk2NzY4MDB8MA&ixlib=rb-4.1.0&q=80&w=300"
    };

    const clinics = [clinic1]

    const clinic = clinics[id]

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
                                    <h5 className="mb-0">Health Services Provided</h5>
                                </Card.Header>
                                <ListGroup variant="flush">
                                    {clinic.connectedServices.map((service, index) => (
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

                            {/* Connected Pharmacies */}
                            <Card className="mb-4">
                                <Card.Header className="pharmacy-header">
                                    <h5 className="mb-0">Partner Pharmacies</h5>
                                </Card.Header>
                                <ListGroup variant="flush">
                                    {clinic.connectedPharmacies.map((pharmacy, index) => (
                                        <ListGroup.Item
                                            key={index}
                                            className="connected-item d-flex justify-content-between align-items-center"
                                        >
                                            <span>{pharmacy}</span>
                                            <Button variant="light" size="sm">
                                                View Details
                                            </Button>
                                        </ListGroup.Item>
                                    ))}
                                </ListGroup>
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