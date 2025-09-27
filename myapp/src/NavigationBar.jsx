import { Navbar, Container, Nav, Button } from 'react-bootstrap';
import './NavigationBar.css';
import { useState } from 'react';

function NavigationBar() {
  const [expanded, setExpanded] = useState(false);

  return (
    <>
      <Navbar 
        bg="light" 
        expand="lg" 
        fixed="top" 
        className="shadow-sm"
        expanded={expanded}
        onToggle={setExpanded}
      >
        <Container>
          <Navbar.Brand href="#home" className="fw-bold fs-3 text-primary">
            ❤️ MyHealthMatters
          </Navbar.Brand>
          
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link href="#home">Home</Nav.Link>
              <Nav.Link href="#services">Services</Nav.Link>
              <Nav.Link href="#about">About</Nav.Link>
              <Nav.Link href="#testimonials">Stories</Nav.Link>
              <Nav.Link href="#contact">Contact</Nav.Link>
            </Nav>
            
            <div className="d-flex gap-2">
              <Button variant="outline-primary" size="sm">
                Find Resources
              </Button>
              <Button variant="primary" size="sm">
                Get Help Now
              </Button>
            </div>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
}

export default NavigationBar;
