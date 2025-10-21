import { Container, Row, Col, Card, Button, Table, ListGroup, Carousel, Spinner } from 'react-bootstrap';
import NavigationBar from '../NavigationBar';
import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react'
import './PharmacyInstance1.css';

export function PharmacyInstance1() {

    const API_KEY = "";


    const navigate = useNavigate();
    const { id } = useParams();

    const [pharmacy, setPharmacy] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [fullAddress, setFullAddress] = useState('');

    // fetch backend data
    useEffect(() => {
        const fetchPharmacy = async () => {
        try {
            const res = await fetch(`http://localhost:8080/api/pharmacies/${id}`);
            if (!res.ok) throw new Error("Failed to fetch pharmacy");
            const data = await res.json();
            setPharmacy(data);

            if (data.pharmacy_address) {
                const address = `${data.pharmacy_address}`
                setFullAddress(address);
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


    // navigation helpers
    const handleClick = (path) => navigate(path);
    const handleViewClinic = (id) => navigate(`/clinic/${id}`);
    const handleViewPharmacy = (id) => navigate(`/pharmacy/${id}`);

    // render states
    if (loading) return <div className="text-center mt-5"><Spinner animation="border" /></div>;
    if (error) return <div className="text-danger text-center mt-5">Error: {error}</div>;
    if (!pharmacy) return <div className="text-center mt-5">Pharmacy not found</div>;

    const mapEmbedUrl = `https://www.google.com/maps/embed/v1/place?key=${API_KEY}&q=${encodeURIComponent(fullAddress)}&zoom=15`;
    
    // Street View Static API URL (cheaper than interactive)
    const streetViewUrl = `https://maps.googleapis.com/maps/api/streetview?size=600x400&location=${encodeURIComponent(fullAddress)}&key=${API_KEY}`;

    return (
        <>
            <NavigationBar />
            <div className="pharmacy-instance">
                <Container className="mt-4">
                    {/* Main Info */}
                    <Card className="mb-4" style={{ width: '1000px', height: '1000px' }}>
                        {/* <Carousel interval={4000} pause="hover">
                            {pharmacy.images.map((imgUrl, index) => (
                                <Carousel.Item key={index}>
                                    <img
                                        className="w-100 pharmacy-image"
                                        src={imgUrl}
                                        alt={`Pharmacy Slide ${index + 1}`}
                                    />
                                </Carousel.Item>
                            ))}
                        </Carousel> */}
                        <Card.Body>
                            <Card.Title as="h2" className="pharmacy-title">{pharmacy.pharmacy_name}</Card.Title>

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

                    <Row className="mt-4">
                        {/* Connected Clinics */}
                        {/* <Col md={6}>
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
                        </Col> */}

                        {/* Connected Health Services */}
                        {/* <Col md={6}>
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
                        </Col> */}
                    </Row>


                    {/* Map */}
                    {/* <Card>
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
                    </Card> */}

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
                        </Col>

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
                                                title={`Map of ${pharmacy.pharmacy_name}`}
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
                                                alt={`Street view of ${pharmacy.pharmacy_name}`}
                                                style={{ width: '100%', height: '400px', objectFit: 'cover' }}
                                            />
                                        </Card.Body>
                                    </Card>
                                </Col>
                            </Row>
                            )}


                        
                    </Row>
                </Container>
            </div>
        </>
    );
}

export default PharmacyInstance1;
