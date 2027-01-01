import { useState } from "react";
import { Col, Row } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import PostList from "../components/PostList";
import Sidebar from "../components/Sidebar";
import PaginationBar from "../components/PaginationBar";
import { categories, posts, tags } from "../data/mockData";
import { Api } from "../data/data";
import { useEffect } from "react";

export default function HomePage() {
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const [posts, setPosts] = useState([]);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const load = async () => {
      try {
        const result = await Api.getPosts(page);
        setPosts(result);
        const total = await Api.getTotalPages();
        setTotalPages(total);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    load();
  }, []);

  const getPosts = async (n) => {
    try {
      const result = await Api.getPosts(n);
      setPosts(result);
      setPage(n);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const getFilterPosts = async (searchQuery) => {
    try {
      const result = await Api.getPosts(1, searchQuery);
      setPosts(result);
      const total = await Api.getTotalPages(searchQuery);
      setTotalPages(total);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  return (
    <Row>
      <Col md={8}>
        <PostList posts={posts} onSelect={(id) => navigate(`/post/${id}`)} />
        <PaginationBar
          page={page}
          totalPages={totalPages}
          onChange={getPosts}
        />
      </Col>
      <Col md={4}>
        <Sidebar
          categories={categories}
          tags={tags}
          onSearch={getFilterPosts}
          onCategorySelect={(id) => console.log("category", id)}
          onTagSelect={(tag) => console.log("tag", tag)}
        />
      </Col>
    </Row>
  );
}
