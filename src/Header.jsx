import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Offcanvas from 'react-bootstrap/Offcanvas';
import React from "react";
import { Link } from 'react-router-dom/cjs/react-router-dom.min';


function OffcanvasExample({children}) {

  return (
    <>
      {['md'].map((expand) => (
        <Navbar key={expand} expand={expand} className="bg-body-tertiary mb-3">
          <Container fluid>
            <Navbar.Brand href="#" className='title'>THE Grill</Navbar.Brand>
            <Navbar.Toggle aria-controls={`offcanvasNavbar-expand-${expand}`} />
            <Navbar.Offcanvas
              id={`offcanvasNavbar-expand-${expand}`}
              aria-labelledby={`offcanvasNavbarLabel-expand-${expand}`}
              placement="end"
            >
              <Offcanvas.Header closeButton>
                <Offcanvas.Title id={`offcanvasNavbarLabel-expand-${expand}`} className='title'>
                  THE Grill
                </Offcanvas.Title>
              </Offcanvas.Header>
              <Offcanvas.Body>
                <Nav className="justify-content-end flex-grow-1 pe-3">
                  {/* <Nav.Link href="#action1" >Home</Nav.Link> */}
                  <Link to="/home">Home</Link>
                  {/* <Nav.Link href="#action2" >About Us</Nav.Link> */}
                  <Link to="/About">About</Link>
                  {/* <Nav.Link href="#action2" >Menu</Nav.Link> */}
                  <Link to="/Menu">Menu</Link>
                  
                  {/* <Nav.Link href="#action1">Gallery</Nav.Link> */}
                  <Link to="/Gallery">Gallery</Link>
                  {/* <Nav.Link href="#action1">Contact Us</Nav.Link> */}
                  <Link to="/Contact">Contact</Link>
                </Nav>
                <Form className="d-flex">
                  <Button className='buttoncolor'>Online Order</Button>
                </Form>
              </Offcanvas.Body>
            </Navbar.Offcanvas>
          </Container>
        </Navbar>
      ))}

{children}

    </>
  );
}

export default OffcanvasExample;