import { Container, Row, Col, Button, Badge } from 'react-bootstrap';
import './HeroSection.css';

export function HeroSection() {
  return (
        <section className="hero-section">
            <div className="hero-content px-3 px-md-5">
                <Row className="align-items-center g-5">
                    
                    <Col lg={6}>
                        
                        <h1 className="display-4 fw-bold mb-4">
                            Your Health Journey Starts Here
                        </h1>
                        
                        <p className="lead mb-4">
                            Connect with free and affordable healthcare resources in your community. 
                            No insurance? No problem. We're here to help you find the care you deserve.
                        </p>
                        
                        <div className="d-flex justify-content-center align-items-center mb-3 gap-2">
                            <Button href="#overview" variant="light" size="lg" className="px-4">
                                Start Now
                            </Button>
                            <Button href="#fdl" variant="light" size="lg" className="px-4">
                                Poverty Line
                            </Button>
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
            </div>
        </section>
  );
}
