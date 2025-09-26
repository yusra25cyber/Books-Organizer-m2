import { useContext } from "react";
import { Col, Container, Row } from "react-bootstrap";
import BookCard from "../components/BookCard";
import { BookContext } from "../contexts/BookContext";

export default function Home() {
  const books = useContext(BookContext).books;
  return (
    <Container>
      <h1 className="my-3">Your books</h1>
      <Row>
        <CardGroup books={books} />
      </Row>
    </Container>
  );
}

function CardGroup({ books }) {
  return books.map((book) => {
    return (
      <Col md={4} key={book.id}>
        <BookCard book={book} />
      </Col>
    );
  });
}
