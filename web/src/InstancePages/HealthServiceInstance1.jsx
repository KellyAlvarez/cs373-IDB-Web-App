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
  const [mapUrl, setMapUrl] = useState('');
  const [streetUrl, setStreetUrl] = useState(''); 

  const clinicsLink = "/clinics";
  const pharmacyLink = "/pharmacies";

  useEffect(() => {
    const fetchService = async () => {
      try {
        const res = await fetch(`http://localhost:8080/api/services/${id}`);
        if (!res.ok) throw new Error("Failed to fetch service");
        const res1 = await fetch(`http://localhost:8080/api/services/${id}/closest_clinics`);
        if (!res1.ok) throw new Error("Failed to fetch clinics");
        const res2 = await fetch(`http://localhost:8080/api/services/${id}/closest_pharmacies`);
        if (!res2.ok) throw new Error("Failed to fetch pharmacies");
        
        const data = await res.json();
        const data1 = await res1.json();
        const data2 = await res2.json();

        data.connectedClinics = data1.closest_clinics
            ? Object.entries(data1.closest_clinics).map(([name, id]) => ({ name, id }))
            : [];

        data.connectedPharmacies = data2.closest_pharmacies
            ? Object.entries(data2.closest_pharmacies).map(([name, id]) => ({ name, id }))
            : [];

        if (data.street_address) {
          try {
            const parsed = JSON.parse(data.street_address);
            const human = JSON.parse(parsed.human_address);
            data.street_address = [human.address, human.city, human.state, human.zip].filter(Boolean).join(", ");
            setFullAddress(data.street_address);
            const mapRes = await fetch(`http://localhost:8080/api/extapi/maps?address=${encodeURIComponent(data.street_address)}`);
            const streetRes = await fetch(`http://localhost:8080/api/extapi/street?address=${encodeURIComponent(data.street_address)}`);
            const mapData = await mapRes.json();
            const streetData = await streetRes.json();

            setMapUrl(mapData.src);
            setStreetUrl(streetData.src);
          } catch (err) {
            console.warn("Error parsing street_address:", err);
          }
        }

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

  const handleViewClinic = (id) => navigate(`/clinic/${id}`);
  const handleViewPharmacy = (id) => navigate(`/pharmacy/${id}`);

  if (loading) return <div className="text-center mt-5"><Spinner animation="border" /></div>;
  if (error) return <div className="text-danger text-center mt-5">Error: {error}</div>;
  if (!service) return <div className="text-center mt-5">Service not found</div>;

  // const mapEmbedUrl = `https://www.google.com/maps/embed/v1/place?key=${API_KEY}&q=${encodeURIComponent(fullAddress)}&zoom=15`;
  // const streetViewUrl = `https://maps.googleapis.com/maps/api/streetview?size=600x400&location=${encodeURIComponent(fullAddress)}&key=${API_KEY}`;

  return (
    <>
      <NavigationBar />
      <div className="health-service-instance">
        <Container className="mt-4">
          <Row className="g-4">
            <Col lg={8}>
              <Card className="mb-4">
                <Card.Body>
                  <Card.Title className="mb-4">{service.facility_name}</Card.Title>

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
                      <p className="text-muted">
                        {service.website && service.website !== "No website available" ? (
                          <a href={service.website} target="_blank" rel="noopener noreferrer">{service.website}</a>
                        ) : (
                          "N/A"
                        )}
                      </p>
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
                          title={`Map of ${service.facility_name}`}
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
                          alt={`Street view of ${service.facility_name}`}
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
                  {service.connectedClinics.map((clinic, index) => (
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
                  <h5 className="mb-0">Related Pharmacies</h5>
                </Card.Header>
                <ListGroup variant="flush">
                  {service.connectedPharmacies.map((pharmacy, index) => (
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

export default HealthServiceInstance1;