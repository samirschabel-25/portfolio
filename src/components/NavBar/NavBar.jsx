import React from "react";
import "./NavBar.css"
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from "react-router-dom";

function NavBar() {
    return (
        <Navbar bg="dark" data-bs-theme="dark">
            <Container>
                <Navbar.Brand as={Link} to="/">Portfolio</Navbar.Brand>
                <Nav className="me-auto">
                    <Nav.Link as={Link} to="/">Hauptseite</Nav.Link>
                    <Nav.Link as={Link} to="/skill">Techstack</Nav.Link>
                    <Nav.Link as={Link} to="/projects">Projekte</Nav.Link>
                    <Nav.Link as={Link} to="/cv">Curriculum Vitae</Nav.Link>
                    <Nav.Link as={Link} to="/contact">Kontakt</Nav.Link>
                </Nav>
            </Container>
        </Navbar>
    );
};

export default NavBar;