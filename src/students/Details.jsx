import { useEffect } from 'react';
import { useParams } from 'react-router-dom'
import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Detail() {

    const { id } = useParams();
    const [data, setData] = useState("");
    const [error, setError] = useState("");

     useEffect(function(){
  
          fetch('http://localhost:5000/students/' +id ).
          then(function(response){
            if(response.ok){
                return response.json();}
                else{ throw new Error("Server issue")}
          }).
          then(function(response){
            setData(response)
          }).
          catch(function(error){
            setError(error.message);
            console.log(error.message);
          })

     },[id]);

  return (
  <>
  <h1>Student Details</h1>
  <h3><Link to='/'>Back to List </Link></h3>
   {error && <span style={{ color: "red" }}>{error}</span>}

   <table border="1">
        <thead>
          <tr>
            <th>id</th>
             <th>name</th>
              <th>age</th>
               <th>gender</th>
                <th>contact</th>
                 <th>email</th>
                  <th>action</th>
          </tr>
        </thead>
        <tbody>
            <tr>
                <td> {data && data.id} </td>
                <td> {data && data.name} </td>
                <td> {data && data.age} </td>
                <td> {data && data.gender} </td>
                <td> {data && data.contact} </td>
                <td> {data && data.email} </td>
                <td>
                    data &&
                    (<>
                        <Link to ={"/edit/" + data.id}>Edit</Link> &#32;
                        <Link to ={"/delete/" + data.id}>Delete</Link>
                    </>)
                </td>
            </tr>
        </tbody>
        </table>
    </>
  )
}