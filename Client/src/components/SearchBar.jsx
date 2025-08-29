// Client/src/components/SearchBar.jsx
import React, { useState } from "react";
import { Form, Button, Row, Col } from "react-bootstrap";

const mediaOptions = [
  "all",
  "music",
  "movie",
  "podcast",
  "audiobook",
  "shortFilm",
  "tvShow",
  "software",
  "ebook",
];
/*
Searchbar component allows the user to type an input and select a media type from 
a dropdown.  Handle submit triggers the search.*/
const SearchBar = ({ onSearch }) => {
  const [term, setTerm] = useState("");
  const [media, setMedia] = useState("all");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (term.trim()) {
      onSearch(term, media);
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Row className="align-items-center g-2">
        <Col xs={12} md={6}>
          <Form.Control
            type="text"
            placeholder="Search iTunes..."
            value={term}
            onChange={(e) => setTerm(e.target.value)}
          />
        </Col>
        <Col xs={6} md={3}>
          <Form.Select value={media} onChange={(e) => setMedia(e.target.value)}>
            {mediaOptions.map((type) => (
              <option key={type} value={type}>
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </option>
            ))}
          </Form.Select>
        </Col>
        <Col xs={6} md={3}>
          <Button variant="primary" type="submit" className="w-100">
            Search
          </Button>
        </Col>
      </Row>
    </Form>
  );
};

export default SearchBar;
