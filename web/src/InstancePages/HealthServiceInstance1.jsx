import { Container, Row, Col, Card, ListGroup, Button, Spinner } from 'react-bootstrap';
import NavigationBar from '../NavigationBar';
import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import './HealthServiceInstance1.css';

export function HealthServiceInstance1() {
  const navigate = useNavigate();
  const { id } = useParams();
  const API_KEY = "";

  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [fullAddress, setFullAddress] = useState('');

  // fetch backend data
  useEffect(() => {
    const fetchService = async () => {
      try {
        const res = await fetch(`http://localhost:8080/api/services/${id}`);
        if (!res.ok) throw new Error("Failed to fetch service");
        const data = await res.json();

        // parse street_address json
        if (data.street_address) {
          try {
            const parsed = JSON.parse(data.street_address); // parse street_address json
            const human = JSON.parse(parsed.human_address); // parse human_address json
            data.street_address = [human.address, human.city, human.state, human.zip].filter(Boolean).join(", ");
            setFullAddress(data.street_address)
          } catch (err) {
            console.warn("Error parsing street_address:", err);
          }
        }
        // parse website json
        if (data.website) {
          try {
            const parsed = JSON.parse(data.website);
            data.website = parsed.url || data.website;
          } catch (err) {
            console.warn("Error parsing website:", err);
          }
        }

        setService(data);
      } catch (err) {
        console.error("Error fetching service:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchService();
  }, [id]);


  // navigation helpers
  const handleClick = (path) => navigate(path);
  const handleViewClinic = (id) => navigate(`/clinic/${id}`);
  const handleViewPharmacy = (id) => navigate(`/pharmacy/${id}`);

  // Maps Embed API URL (unlimited requests!)
  const mapEmbedUrl = `https://www.google.com/maps/embed/v1/place?key=${API_KEY}&q=${encodeURIComponent(fullAddress)}&zoom=15`;
    
  // Street View Static API URL (cheaper than interactive)
  const streetViewUrl = `https://maps.googleapis.com/maps/api/streetview?size=600x400&location=${encodeURIComponent(fullAddress)}&key=${API_KEY}`;

  // render states
  if (loading) return <div className="text-center mt-5"><Spinner animation="border" /></div>;
  if (error) return <div className="text-danger text-center mt-5">Error: {error}</div>;
  if (!service) return <div className="text-center mt-5">Service not found</div>;

  return (
    <>
      <NavigationBar />
      <div className="health-service-instance">
        <Container className="mt-4">
          <Row className="g-4">
            {/* Main Info */}
            <Col lg={8}>
              <Card className="service-card mb-4" style={{ width: '700px' }}>
                {/* {service.image && (
                  <Card.Img
                    variant="top"
                    src={service.image}
                    alt={service.name}
                    className="service-image"
                  />
                )} */}
                <Card.Body>
                  <Card.Title className="service-title">{service.facility_name}</Card.Title>

                  {service.street_address && (
                    <>
                      <h5>Address</h5>
                      <p className="text-muted">{service.street_address}</p>
                    </>
                  )}

                  {service.zip_code && (
                    <>
                      <h5>Zip Code</h5>
                      <p className="text-muted">{service.zip_code}</p>
                    </>
                  )}

                  {service.hours && (
                    <>
                      <h5>Hours</h5>
                      <p className="text-muted">{service.hours}</p>
                    </>
                  )}

                  {service.website && (
                    <>
                      <h5>Website</h5>
                      <p className="text-muted">{service.website && service.website !== "No website available" ?
                        (<a href={service.website} target="_blank" rel="noopener noreferrer">{service.website}</a>) : ("N/A")}</p>
                    </>
                  )}

                  {service.phone_number && (
                    <>
                      <h5>Phone Number</h5>
                      <p className="text-muted">{service.phone_number}</p>
                    </>
                  )}
                </Card.Body>
              </Card>
            </Col>

            <Col lg={4}>

              {/* Connected Clinics */}

              {/* Connected Pharmacies */}

            </Col>
          </Row>

          {/* Map */}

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
                                                    title={`Map of ${service.facility_name}`}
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
                                                    alt={`Street view of ${service.facility_name}`}
                                                    style={{ width: '100%', height: '400px', objectFit: 'cover' }}
                                                />
                                            </Card.Body>
                                        </Card>
                                    </Col>
                                </Row>
                            )}

        </Container>
      </div>
    </>
  );
}

export default HealthServiceInstance1;

