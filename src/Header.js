// src/Header.js (นำโค้ดเก่าของคุณกลับมา)

import React from "react";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form"; // อาจจะยังใช้อยู่
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import "bootstrap/dist/css/bootstrap.min.css";
import { SocialIcon } from "react-social-icons";
import { Link } from "react-router-dom"; // ต้องใช้ Link

const Header = () => {
    return (
        <Navbar bg="warning" expand="lg">
            <Container fluid>
                <Navbar.Brand as={Link} to="/"> {/* แก้ตรงนี้ให้ใช้ Link */}
                    <img
                        src="logo2.png"
                        alt="Logo"
                        style={{ height: "100px", width: "auto", padding: 0 }}
                    />
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="navbarScroll" />
                <Navbar.Collapse id="navbarScroll">
                    <Nav
                        className="me-auto my-2 my-lg-0"
                        style={{ maxHeight: "75px" }}
                    >
                        <Nav>
                            {/* ใช้ Link เพื่อนำทางไปหน้าหลัก */}
                            <Link 
                                to="/" 
                                style={{ padding: 15, textDecoration: "none", fontFamily: "Comic Sans MS", fontSize: "18px", fontWeight: "bold", color: "black" }}>
                                Home
                            </Link>
                        </Nav>
                        {/* ส่วนของ NavDropdown อื่นๆ ตามโค้ดเดิมของคุณ */}
                        <NavDropdown
                            title="PlatForm"
                            id="navbarScrollingDropdown"
                            style={{ padding: 7, textDecoration: "none" , 
                            fontFamily: "Comic Sans MS", fontSize: "18px", fontWeight: "bold", color: "black" }}>
                            <NavDropdown.Item href="#action3">Netflix</NavDropdown.Item>
                            <NavDropdown.Item href="#action4">Disney+ Hostar</NavDropdown.Item>
                            <NavDropdown.Item href="#action5">HBO</NavDropdown.Item>
                            <NavDropdown.Item href="#action6">Others</NavDropdown.Item>
                            {/* ... และอื่นๆ */}
                        </NavDropdown>
                        <NavDropdown
                            title="Action"
                            id="navbarScrollingDropdown"
                            style={{ padding: 7, textDecoration: "none" , 
                            fontFamily: "Comic Sans MS", fontSize: "18px", fontWeight: "bold", color: "black" }}>
                            <NavDropdown.Item as={Link} to="/watchlist">Watch list</NavDropdown.Item>
                            <NavDropdown.Item href="#action4">Watched</NavDropdown.Item> {/* ถ้ามี Route อื่นๆ ก็ใช้ as={Link} */}
                        </NavDropdown>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};
export default Header;