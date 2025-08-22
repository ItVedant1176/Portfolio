import React from "react";
import { Form, Button, Container } from "react-bootstrap";

function Signup() {
  return (
    <Container className="mt-5">
      <h2 className="section-title">📝 Sign Up</h2>
      <Form>
        <Form.Group className="mb-3">
          <Form.Label>Full Name</Form.Label>
          <Form.Control type="text" placeholder="Enter full name" />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control type="email" placeholder="Enter email" />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Password</Form.Label>
          <Form.Control type="password" placeholder="Password" />
        </Form.Group>
        <Button variant="success">Sign Up</Button>
      </Form>
    </Container>
  );
}

export default Signup;
