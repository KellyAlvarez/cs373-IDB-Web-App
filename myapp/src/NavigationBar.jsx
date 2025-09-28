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
            MyHealthMatters
          </Navbar.Brand>
          
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link href="#home">Home</Nav.Link>
              <Nav.Link href="#services">Health Services</Nav.Link>
              <Nav.Link href="#testimonials">Clinics</Nav.Link>
              <Nav.Link href="#contact">Pharmacies</Nav.Link>
              <Nav.Link href="#about">About</Nav.Link>
            </Nav>
            
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
}

export default NavigationBar;
