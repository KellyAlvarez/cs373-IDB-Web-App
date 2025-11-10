import { Navbar, Container, Nav, Button, Form } from 'react-bootstrap';
import './NavigationBar.css';
import { Link, useNavigate } from "react-router-dom";
import { useState } from 'react';

function NavigationBar() {
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    navigate(`/search?q=${encodeURIComponent(trimmed)}`);
    setExpanded(false);
  };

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
          <Navbar.Brand as={Link} to="/" className="fw-bold fs-3 text-primary">
            MyHealthMatters
          </Navbar.Brand>
          
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link as={Link} to="/">Home</Nav.Link>
              <Nav.Link as={Link} to="/about">About</Nav.Link>
              <Nav.Link as={Link} to="/services">Health Services</Nav.Link>
              <Nav.Link as={Link} to="/clinics">Clinics</Nav.Link>
              <Nav.Link as={Link} to="/pharmacies">Pharmacies</Nav.Link>
            </Nav>
            <Form className="d-flex ms-auto" onSubmit={handleSearchSubmit} role="search">
              <Form.Control
                type="search"
                placeholder="Search..."
                className="me-2"
                aria-label="Search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <Button variant="outline-primary" type="submit">Search</Button>
            </Form>
            
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
}

export default NavigationBar;
