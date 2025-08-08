import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

export default function Detail() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`http://localhost:5000/students/${id}`)
      .then((response) => {
        if (response.ok) return response.json();
        else throw new Error("Server issue");
      })
      .then((response) => setData(response))
      .catch((error) => {
        setError(error.message);
        console.log(error.message);
      });
  }, [id]);

  // Styles
  const tableStyle = {
    borderCollapse: 'collapse',
    width: '80%',
    margin: '20px auto',
    fontFamily: 'Arial, sans-serif',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
  };

  const thTdStyle = {
    border: '1px solid #ddd',
    padding: '10px',
    textAlign: 'center'
  };

  const headerStyle = {
    backgroundColor: '#f2f2f2',
    fontWeight: 'bold'
  };

  const actionStyle = {
    display: 'flex',
    gap: '10px',
    justifyContent: 'center'
  };

  const buttonStyle = {
    padding: '6px 12px',
    borderRadius: '5px',
    textDecoration: 'none',
    color: 'white',
    fontWeight: 'bold',
    cursor: 'pointer'
  };

  const editButtonStyle = {
    ...buttonStyle,
    backgroundColor: '#4CAF50' // Green
  };

  const deleteButtonStyle = {
    ...buttonStyle,
    backgroundColor: '#f44336' // Red
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1 style={{ textAlign: 'center' }}>Student Details</h1>
      <h3 style={{ textAlign: 'center' }}>
        <Link to='/'>⬅ Back to List</Link>
      </h3>

      {error && (
        <div style={{ color: "red", textAlign: 'center' }}>
          {error}
        </div>
      )}

      {data && (
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={{ ...thTdStyle, ...headerStyle }}>ID</th>
              <th style={{ ...thTdStyle, ...headerStyle }}>Name</th>
              <th style={{ ...thTdStyle, ...headerStyle }}>Age</th>
              <th style={{ ...thTdStyle, ...headerStyle }}>Gender</th>
              <th style={{ ...thTdStyle, ...headerStyle }}>Contact</th>
              <th style={{ ...thTdStyle, ...headerStyle }}>Email</th>
              <th style={{ ...thTdStyle, ...headerStyle }}>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={thTdStyle}>{data.id}</td>
              <td style={thTdStyle}>{data.name}</td>
              <td style={thTdStyle}>{data.age}</td>
              <td style={thTdStyle}>{data.gender}</td>
              <td style={thTdStyle}>{data.contact}</td>
              <td style={thTdStyle}>{data.email}</td>
              <td style={thTdStyle}>
                <div style={actionStyle}>
                  <Link to={`/edit/${data.id}`} style={editButtonStyle}>✏️ Edit</Link>
                  <Link to={`/delete/${data.id}`} style={deleteButtonStyle}>🗑️ Delete</Link>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      )}
    </div>
  );
}
