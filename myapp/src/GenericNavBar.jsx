import { Navbar, Container, Nav } from 'react-bootstrap';
import './GenericNavBar.css';

function GenericNavBar() {
  return (
    <Navbar expand="lg" className="navbar-top" variant="dark">
      <Container fluid>
        <Navbar.Brand href="#">MyHealthMatters</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#green-spaces">Green Spaces</Nav.Link>
            <Nav.Link href="#events">Events</Nav.Link>
            <Nav.Link href="#organizations">Organizations</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default GenericNavBar;
