import { Route, Routes } from 'react-router-dom';
import Layout from './layout/Layout';
import HomePage from './pages/HomePage';
import PostPage from './pages/PostPage';
import PostEditPage from './pages/PostEditPage';
import AboutPage from './pages/About';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/post/:id" element={<PostPage />} />
        <Route path="/panel/new" element={<PostEditPage />} />
        <Route path="/panel/edit/:id" element={<PostEditPage />} />
        <Route path="/about" element={<AboutPage />} />
      </Route>
    </Routes>
  );
}
