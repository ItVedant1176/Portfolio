import React from "react";
import { Link } from "react-router-dom";
import { Navbar, Nav, Container } from "react-bootstrap";

function NavbarComp() {
  return (
    <Navbar expand="lg" className="navbar-custom sticky-top bg-dark" variant="dark">
      <Container>
        <Navbar.Brand as={Link} to="/">🌟 Kartiki</Navbar.Brand>
        <Navbar.Toggle aria-controls="navbar-nav" />
        <Navbar.Collapse id="navbar-nav" className="justify-content-end">
          <Nav>
            <Nav.Link as={Link} to="/">HOME</Nav.Link>
            {/* Go directly to education tab by default */}
            <Nav.Link as={Link} to="/qualification/education">QUALIFICATION</Nav.Link>
            {/* <Nav.Link as={Link} to="/qualification/experience">Experience</Nav.Link> */}
            <Nav.Link as={Link} to="/skills">SKILLS</Nav.Link>
            <Nav.Link as={Link} to="/contact">CONTACT</Nav.Link>
            <Nav.Link as={Link} to="/signup">SIGN UP</Nav.Link>
            <Nav.Link as={Link} to="/login">LOGIN</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavbarComp;
