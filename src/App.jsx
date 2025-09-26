import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Nav, Navbar } from "react-bootstrap";
import { BrowserRouter, Link, Outlet, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import ErrorPage from "./pages/ErrorPage";
import AddBook from "./pages/AddBook";
import useLocalStorage from "use-local-storage";
import { BookContext } from "./contexts/BookContext";
import { AuthContext } from "./AuthContext";
import Login from "./pages/Login";
import EditBook from "./pages/EditBook";
import Logout from "./pages/Logout";

function Layout() {
  return (
    <>
      <Navbar bg="light" variant="light">
        <Container>
          <Navbar.Brand as={Link} to="/">
            Books
          </Navbar.Brand>
          <Nav>
            <Nav.Link as={Link} to="/add">
              Add Book
            </Nav.Link>
            <Nav.Link as={Link} to="/logout">
              Logout
            </Nav.Link>
          </Nav>
        </Container>
      </Navbar>
      <Outlet />
    </>
  );
}

export default function App() {
  const [token, setToken] = useLocalStorage("token", null);
  const [books, setBooks] = useLocalStorage("books", []);
  return (
    <AuthContext.Provider value={{ token, setToken }}>
      <BookContext.Provider value={{ books, setBooks }}>
        <BrowserRouter>
          <Routes>
            <Route index element={<Login />} />

            <Route path="/" element={<Layout />}>
              <Route path="/home" element={<Home />} />
              <Route path="add" element={<AddBook />} />
              <Route path="book/:id" element={<EditBook />} />
              <Route path="/logout" element={<Logout />} />
            </Route>
            <Route path="*" element={<ErrorPage />} />
          </Routes>
        </BrowserRouter>
      </BookContext.Provider>
    </AuthContext.Provider>
  );
}
