import React from "react";
import { Table } from "react-bootstrap";

function Education() {
  return (
    <div className="mt-4">
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Degree</th>
            <th>Institution</th>
            <th>Year</th>
            <th>Percentage</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>B.Sc Computer Science</td>
            <td>ABC University</td>
            <td>2022</td>
            <td>85%</td>
          </tr>
          <tr>
            <td>HSC</td>
            <td>XYZ College</td>
            <td>2019</td>
            <td>88%</td>
          </tr>
        </tbody>
      </Table>
    </div>
  );
}

export default Education;
