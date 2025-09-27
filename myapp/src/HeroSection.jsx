import { Container, Row, Col, Button, Badge } from 'react-bootstrap';
import './HeroSection.css';

export function HeroSection() {
  return (
    <section id="home" className="hero-section">
      <Container fluid>
        <Row className="align-items-center g-5">
          <Col lg={6}>
            <Badge bg="light" text="dark" className="mb-3 px-3 py-2">
              🏥 Free Healthcare Resources
            </Badge>
            
            <h1 className="display-4 fw-bold mb-4">
              Your Health Journey Starts Here
            </h1>
            
            <p className="lead mb-4">
              Connect with free and affordable healthcare resources in your community. 
              No insurance? No problem. We're here to help you find the care you deserve.
            </p>
            
            <div className="d-flex flex-column flex-sm-row gap-3 mb-4">
              <Button variant="light" size="lg" className="px-4">
                🔍 Find Local Resources
              </Button>
              <Button variant="outline-light" size="lg" className="px-4">
                📞 Emergency Help
              </Button>
            </div>
            
            <div className="d-flex flex-wrap gap-4 text-white-50">
              <small>✅ 100% Free Service</small>
              <small>🌍 Nationwide Coverage</small>
              <small>🤝 Trusted by 25,000+ People</small>
            </div>
          </Col>
          
          <Col lg={6}>
            <div className="position-relative">
              <img
                src="https://images.unsplash.com/photo-1530043123514-c01b94ef483b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwaGVhbHRoY2FyZSUyMGNvbW11bml0eSUyMHN1cHBvcnR8ZW58MXx8fHwxNzU4OTgzMDgwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Diverse healthcare community"
                className="img-fluid rounded-3 shadow-lg"
              />
              
              <div className="position-absolute top-0 start-0 m-3">
                <Badge bg="success" className="px-3 py-2">
                  <i className="bi bi-check-circle"></i> Free Clinic Available
                </Badge>
              </div>
              
              <div className="position-absolute bottom-0 end-0 m-3">
                <Badge bg="info" className="px-3 py-2">
                  <i className="bi bi-heart"></i> Mental Health Support
                </Badge>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
