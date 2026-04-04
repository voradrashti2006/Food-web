

import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Offcanvas from 'react-bootstrap/Offcanvas';
import React from "react";
import { Link } from 'react-router-dom';

function OffcanvasExample({ children }) {
  return (
    <>
      <Navbar expand="lg" fixed="top" className="bg-body-tertiary mb-3 px-3">
        <Container fluid>
          
          {/* LOGO */}
          <Navbar.Brand className="title">THE Grill</Navbar.Brand>

          {/* TOGGLE BUTTON */}
          <Navbar.Toggle aria-controls="offcanvasNavbar" />

          {/* OFFCANVAS MENU */}
          <Navbar.Offcanvas
            id="offcanvasNavbar"
            placement="end"
          >
            <Offcanvas.Header closeButton>
              <Offcanvas.Title className="title">
                THE Grill
              </Offcanvas.Title>
            </Offcanvas.Header>

            <Offcanvas.Body>

              {/* NAV LINKS */}
              <Nav className="ms-auto nav-links">
                <Link to="/">Home</Link>
                <Link to="/About">About</Link>
                <Link to="/Menu">Menu</Link>
                <Link to="/Gallery">Gallery</Link>
                <Link to="/Contact">Contact</Link>
              </Nav>

              {/* BUTTON */}
              <div className="d-flex justify-content-center mt-3 mt-lg-0">
                <Button className='buttoncolor'>Online Order</Button>
              </div>

            </Offcanvas.Body>
          </Navbar.Offcanvas>
        </Container>
      </Navbar>

      {children}
    </>
  );
}

export default OffcanvasExample;