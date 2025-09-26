import { useContext, useState } from "react";
import { Button, Container, Form } from "react-bootstrap";
import { BookContext } from "../contexts/BookContext";
import { useNavigate } from "react-router-dom";

export default function AddBook() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [completed, setCompleted] = useState(false);
  const setBooks = useContext(BookContext).setBooks;
  const books = useContext(BookContext).books;
  const navigate = useNavigate();
  return (
    <Container>
      <h1 className="my-3">Add Book!</h1>
      <Form
        onSubmit={(event) => {
          event.preventDefault();
          setBooks([
            ...books,

            { id: Date.now(), title, description, completed },
          ]);

          navigate("/home");
        }}
      >
        <Form.Group className="mb-3" controlId="title">
          <Form.Label>Title</Form.Label>
          <Form.Control
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            type="text"
            placeholder=" The world crises and pathway to peace"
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
