import { Container, Nav, Navbar } from 'react-bootstrap';
import { Link } from 'react-router-dom';


export default function AppNavbar({ title = 'My Tech Musings', links = [] }) {
  return (
    <Navbar bg="light" expand="md" className="mb-4">
      <Container>
        <Navbar.Brand as={Link} to="/">
          {title}
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav">
          <Nav className="ms-auto">
            {links.map((link) => (
              <Nav.Link key={link.to} as={Link} to={link.to}>
                {link.label}
              </Nav.Link>
            ))}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
