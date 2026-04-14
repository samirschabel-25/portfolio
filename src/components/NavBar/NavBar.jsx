import React from "react";
import "./NavBar.css"
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';

function NavBar() {
    return (
        <Navbar bg="dark" data-bs-theme="dark">
            <Container>
                <Navbar.Brand href="#home">Portfolio</Navbar.Brand>
                <Nav className="me-auto">
                    <Nav.Link href="/">Hauptseite</Nav.Link>
                    <Nav.Link href="/skill">Techstack</Nav.Link>
                    <Nav.Link href="/projects">Projekte</Nav.Link>
                    <Nav.Link href="/cv">Curriculum Vitae</Nav.Link>
                    <Nav.Link href="/contact">Kontakt</Nav.Link>
                </Nav>
            </Container>
        </Navbar>
        );
    };

 export default NavBar;