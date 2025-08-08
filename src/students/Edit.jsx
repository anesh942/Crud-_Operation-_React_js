import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Container, Row, Col, Button, Form, Alert, Card } from "react-bootstrap";

function Edit() {
  const { id } = useParams();
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [contact, setContact] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`http://localhost:5000/students/${id}`)
      .then((response) => {
        if (response.ok) return response.json();
        else throw new Error("Server issue ....");
      })
      .then((data) => {
        setName(data.name || "");
        setAge(data.age || "");
        setGender(data.gender || "");
        setContact(data.contact || "");
        setEmail(data.email || "");
      })
      .catch((error) => {
        setError(error.message);
        console.error(error.message);
      });
  }, [id]);

  const Update = async (e) => {
    e.preventDefault();
    try {
      const user = { name, age, gender, contact, email };
      const response = await fetch(`http://localhost:5000/students/${id}`, {
        method: "PUT",
        body: JSON.stringify(user),
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        setStatus("✅ Student record has been updated successfully.");
        setError("");
      } else {
        throw new Error("Server issue....");
      }
    } catch (error) {
      setStatus("");
      setError(error.message);
      console.error(error.message);
    }
  };

  return (
    <Container className="mt-5">
      <Row className="mb-4 align-items-center">
        <Col md={6}>
          <h2>Edit Student Information</h2>
        </Col>
        <Col md={6} className="text-md-end">
          <Link to="/" className="btn btn-secondary">
            ⬅ Back to List
          </Link>
        </Col>
      </Row>

      {status && <Alert variant="success">{status}</Alert>}
      {error && <Alert variant="danger">{error}</Alert>}

      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <Card className="p-4 shadow-sm">
            <Form onSubmit={Update}>
              <Form.Group className="mb-3">
                <Form.Label>Name</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter student name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Age</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter age"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Gender</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter gender"
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Contact</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter contact number"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-4">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="Enter email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </Form.Group>

              <div className="text-center">
                <Button type="submit" variant="success" className="px-4">
                  💾 Update Student
                </Button>
              </div>
            </Form>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Edit;
