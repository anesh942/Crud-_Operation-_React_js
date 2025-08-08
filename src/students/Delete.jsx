import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Container, Row, Col, Button, Table, Alert, Card } from "react-bootstrap";

export default function Delete() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`http://localhost:5000/students/${id}`)
      .then((response) => {
        if (response.ok) return response.json();
        else throw new Error("Server issue");
      })
      .then((response) => {
        setData(response);
      })
      .catch((error) => {
        setError(error.message);
        console.log(error.message);
      });
  }, [id]);

  const DeleteBtn = () => {
    fetch(`http://localhost:5000/students/${id}`, {
      method: "DELETE",
    })
      .then((response) => {
        if (response.ok) {
          alert("✅ Record has been deleted successfully.");
          navigate("/");
        } else {
          throw new Error("Server issue");
        }
      })
      .catch((error) => {
        setError(error.message);
        console.log(error.message);
      });
  };

  const Cancel = () => {
    navigate("/");
  };

  return (
    <Container className="mt-5">
      <Row className="mb-4">
        <Col>
          <h2 className="text-danger">⚠️ Delete Confirmation</h2>
          <p>Are you sure you want to delete this student record?</p>
          {error && <Alert variant="danger">{error}</Alert>}
        </Col>
      </Row>

      <Row className="justify-content-center">
        <Col md={10}>
          <Card className="p-3 shadow-sm">
            <Table bordered hover responsive>
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Age</th>
                  <th>Gender</th>
                  <th>Contact</th>
                  <th>Email</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{data?.id}</td>
                  <td>{data?.name}</td>
                  <td>{data?.age}</td>
                  <td>{data?.gender}</td>
                  <td>{data?.contact}</td>
                  <td>{data?.email}</td>
                </tr>
              </tbody>
            </Table>

            <div className="d-flex justify-content-end gap-2 mt-3">
              <Button variant="danger" onClick={DeleteBtn}>
                🗑️ Delete
              </Button>
              <Button variant="secondary" onClick={Cancel}>
                ❌ Cancel
              </Button>
            </div>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
