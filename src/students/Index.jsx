import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import DataTable from "react-data-table-component";
import { Container, Row, Col } from "react-bootstrap";
import { MdModeEdit } from "react-icons/md";
import { FcViewDetails } from "react-icons/fc";
import { RiDeleteBin2Fill } from "react-icons/ri";

export default function Index() {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/students")
      .then((response) => {
        if (response.ok) return response.json();
        else throw new Error("Server issue...");
      })
      .then((objectData) => {
        setData(objectData);
      })
      .catch((error) => {
        setError(error.message);
        console.log(error);
      });
  }, []);

  const filteredData = data.filter((value) =>
    Object.values(value).some((field) =>
      field.toLowerCase().includes(search.toLowerCase())
    )
  );

  const columns = [
    { name: "ID", selector: (data) => data.id, sortable: true, width: "80px" },
    { name: "Name", selector: (data) => data.name, sortable: true },
    { name: "Age", selector: (data) => data.age, sortable: true, width: "80px" },
    { name: "Gender", selector: (data) => data.gender, sortable: true, width: "100px" },
    { name: "Contact", selector: (data) => data.contact, sortable: true },
    { name: "Email", selector: (data) => data.email, sortable: true },
    {
      name: "Actions",
      center: true,
      cell: (data) => (
        <div className="d-flex justify-content-center gap-2">
          <Link to={`/edit/${data.id}`} className="btn btn-sm btn-outline-primary" title="Edit">
            <MdModeEdit size={18} />
          </Link>
          <Link to={`/detail/${data.id}`} className="btn btn-sm btn-outline-info text-white" title="View">
            <FcViewDetails size={18} />
          </Link>
          <Link to={`/delete/${data.id}`} className="btn btn-sm btn-outline-danger" title="Delete">
            <RiDeleteBin2Fill size={18} />
          </Link>
        </div>
      ),
    },
  ];

  return (
    <Container className="mt-4">
      <Row className="mb-3">
        <Col>
          <h2 className="text-center fw-bold">🎓 Student Management Dashboard</h2>
          {error && <p className="text-danger text-center">{error}</p>}
        </Col>
      </Row>

      <Row className="align-items-center mb-3">
        <Col md={6}>
          <Link to="/create" className="btn btn-success">
            ➕ Create New Student
          </Link>
        </Col>
        <Col md={6}>
          <input
            type="text"
            className="form-control"
            placeholder="🔍 Search students..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </Col>
      </Row>

      <Row>
        <Col>
          <div className="shadow rounded border">
            <DataTable
              columns={columns}
              data={filteredData}
              pagination
              fixedHeader
              highlightOnHover
              striped
              responsive
              noDataComponent={<div className="p-3">No matching students found.</div>}
              customStyles={{
                headCells: {
                  style: {
                    fontWeight: "bold",
                    fontSize: "14px",
                    backgroundColor: "#f8f9fa",
                  },
                },
              }}
            />
          </div>
        </Col>
      </Row>
    </Container>
  );
}
