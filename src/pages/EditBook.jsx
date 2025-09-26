import { useContext, useState } from "react";
import { Button } from "react-bootstrap";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import { BookContext } from "../contexts/BookContext";
import { useNavigate, useParams } from "react-router-dom";

export default function EditBook() {
  const setBooks = useContext(BookContext).setBooks;
  const books = useContext(BookContext).books;
  const navigate = useNavigate();
  const id = parseInt(useParams().id);
  const currentBook = books.filter((book) => book.id === id)[0];
  const [title, setTitle] = useState(currentBook.title);
  const [description, setDescription] = useState(currentBook.description);
  const [completed, setCompleted] = useState(currentBook.completed);

  function updateBook(event) {
    event.preventDefault();
    const updatedBooks = books.map((book) => {
      if (book.id === id) {
        return { id, title, description, completed };
      }
      return book;
    });
    setBooks(updatedBooks);
    navigate("/");
  }

  return (
    <Container>
      <h1 className="my-3">Edit Book</h1>
      <Form onSubmit={updateBook}>
        <Form.Group className="mb-3" controlId="title">
          <Form.Label>Title</Form.Label>
          <Form.Control
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            type="text"
            placeholder="Namal"
            required
          />
        </Form.Group>
        <Form.Group className="mb-3" controlId="description">
          <Form.Label>Description</Form.Label>
          <Form.Control
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            as="textarea"
            rows={3}
            placeholder={`1.main tumhari madad k liye hmesha mojood rhunga\n2. mn to sheh or maat khel raha tha. \n3. mujhy katay huy par manzoor nhi`}
            required
          />
        </Form.Group>
        <Form.Check
          type="checkbox"
          id="completed"
          label="Mark as completed"
          checked={completed}
          onChange={(e) => setCompleted(e.target.checked)}
          className="mb-3"
        />
        <Button variant="primary" type="submit">
          Submit
        </Button>
      </Form>
    </Container>
  );
}
