import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";

const ThankYou = () => {
  return (
    <Container className="mt-5">
      <Row className="justify-content-center">
        <Col xs={12} md={8} lg={6}>
          <div
            className="text-center"
            style={{
              padding: "100px 0",
            }}
          >
            <h1>Thank You!</h1>
            <p>Your Order has been successfully sent.</p>
            <Link
              to="/"
              style={{
                backgroundColor: "rgb(255, 153, 0)",
                color: "white",
                padding: "10px 25px",
                textDecoration: "none",
                borderRadius: "10px",
              }}
            >
              Back to Home
            </Link>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default ThankYou;
