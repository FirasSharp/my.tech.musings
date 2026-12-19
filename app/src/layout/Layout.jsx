import { Container } from 'react-bootstrap';
import { Outlet } from 'react-router-dom';
import AppNavbar from '../components/AppNavbar';

const links = [
  { to: '/', label: 'Home' },
  { to: '/panel/new', label: 'New post' },
];

export default function Layout() {
  return (
    <>
      <AppNavbar title="Blog" links={links} />
      <Container className="pb-5">
        <Outlet />
      </Container>
    </>
  );
}
