import { Container } from 'react-bootstrap';
import { Outlet } from 'react-router-dom';
import AppNavbar from '../components/AppNavbar';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/panel/new', label: 'Admin Panel' },
];

export default function Layout() {
  return (
    <>
      <AppNavbar title="My Tech Musings" links={links} />
      <Container className="pb-5">
        <Outlet />
      </Container>
    </>
  );
}
