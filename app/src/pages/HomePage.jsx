import { useState } from "react";
import { Col, Row } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import PostList from "../components/PostList";
import Sidebar from "../components/Sidebar";
import PaginationBar from "../components/PaginationBar";
import { Api } from "../data/data";
import { useEffect } from "react";

export default function HomePage() {
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const [posts, setPosts] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [tags, setTags] = useState([]);
  const [categories, setCategory] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        setPosts(await Api.getPosts(page));
        setTotalPages(await Api.getTotalPages());
        setTags(await Api.getTags())
        setCategory(await Api.getCategories())
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    load();
  }, []);

  const getPosts = async (n) => {
    try {
      setPosts(await Api.getPosts(n));
      setPage(n);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const getFilterPosts = async (searchQuery) => {
    try {
      setPosts(await Api.getPosts(1, searchQuery));
      setTotalPages(await Api.getTotalPages(searchQuery));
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
