import React from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
const Content = () => {
    return (
        <>
            <center>
                <h1>Movie Recomment</h1>
            </center>

            <div className="flex-container">
                <div>
                    <Card>
                        <Card.Img variant="top" src="a.jpg" />

                        <Card.Body>
                            <Card.Title>Aladin</Card.Title>
                            <Card.Text>
                                Disney Plus Hotstar
                            </Card.Text>
                            <button type="button" class="btn btn-outline-secondary">Go Review</button>
                        </Card.Body>
                    </Card>
                </div>
                <div>
                    {" "}
                    <Card>
                        <Card.Img variant="top" src="b.jpg" />
                        <Card.Body>
                            <Card.Title>Bell</Card.Title>
                            <Card.Text>
                                Disney Plus Hotstar
                            </Card.Text>
                            <button type="button" class="btn btn-outline-secondary">Go Review</button>
                        </Card.Body>
                    </Card>
                </div>
                <div>
                    <Card>
                        <Card.Img variant="top" src="h.jpg" />
                        <Card.Body>
                            <Card.Title>Harry Potter</Card.Title>
                            <Card.Text>
                                HBO
                            </Card.Text>
                            <button type="button" class="btn btn-outline-secondary">Go Review</button>
                        </Card.Body>
                    </Card>
                </div>
                <div>
                    <Card>
                        <Card.Img variant="top" src="u.jpg" />
                        <Card.Body>
                            <Card.Title>uglies</Card.Title>
                            <Card.Text>
                                Netflix
                            </Card.Text>
                            <button type="button" class="btn btn-outline-secondary">Go Review</button>

                        </Card.Body>
                    </Card>
                </div>
                <div>
                    {" "}
                    <Card>
                        <Card.Img variant="top" src="p.webp" />
                        <Card.Body>
                            <Card.Title>Avatar</Card.Title>
                            <Card.Text>
                                Disney Plus Hotstar
                            </Card.Text>
                            <button type="button" class="btn btn-outline-secondary">Go Review</button>
                        </Card.Body>
                    </Card>
                </div>
                <div>
                    {" "}
                    <Card>
                        <Card.Img variant="top" src="t.jpg" />
                        <Card.Body>
                            <Card.Title>Guardian of galaxy</Card.Title>
                            <Card.Text>
                                Disney Plus Hotstar
                            </Card.Text>
                            <button type="button" class="btn btn-outline-secondary">Go Review</button>
                        </Card.Body>
                    </Card>
                </div>
                <div>
                    {" "}
                    <Card>
                        <Card.Img variant="top" src="o.jpg" />
                        <Card.Body>
                            <Card.Title>Rise</Card.Title>
                            <Card.Text>
                                Disney Plus Hotstar
                            </Card.Text>
                            <button type="button" class="btn btn-outline-secondary">Go Review</button>
                        </Card.Body>
                    </Card>
                </div>
                <div>
                    {" "}

                    <Card>
                        <Card.Img variant="top" src="k.jpg" />
                        <Card.Body>
                            <Card.Title>elsa</Card.Title>
                            <Card.Text>
                                Disney Plus Hotstar
                            </Card.Text>
                            <button type="button" class="btn btn-outline-secondary">Go Review</button>
                        </Card.Body>
                    </Card>
                </div>
                <div>
                    {" "}
                    <Card>
                        <Card.Img variant="top" src="f.jpg" />
                        <Card.Body>
                            <Card.Title>Avengers</Card.Title>
                            <Card.Text>
                                Disney Plus Hotstar
                            </Card.Text>
                            <button type="button" class="btn btn-outline-secondary">Go Review</button>
                        </Card.Body>
                    </Card>
                </div>
                <div>
                    {" "}
                    <Card>
                        <Card.Img variant="top" src="we.jpg" />
                        <Card.Body>
                            <Card.Title>Wednesday</Card.Title>
                            <Card.Text>
                                Netflix
                            </Card.Text>
                            <button type="button" class="btn btn-outline-secondary">Go Review</button>
                        </Card.Body>
                    </Card>
                </div>
            </div>
        </>
    );
};
export default Content;