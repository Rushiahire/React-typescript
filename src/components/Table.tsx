import React from "react";
import "../styles/table.css";

interface TableItem {
  title: string;
  description: string;
}

interface TableProps {
  tableData: TableItem[];
  deleteRow: (index: number) => void; // added delete handler
  handleUpdateBtn: (index: number) => void;
}

const Table: React.FC<TableProps> = ({
  tableData,
  deleteRow,
  handleUpdateBtn,
}) => {
  return (
    <table className="table">
      <thead>
        <tr>
          <th>Sr No.</th>
          <th>TITLE</th>
          <th>DESCRIPTION</th>
          <th style={{ maxWidth: "5px" }}>Update</th>
          <th style={{ maxWidth: "5px" }}>DELETE</th>
        </tr>
      </thead>

      <tbody>
        {tableData.length > 0 ? (
          tableData.map((item, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{item.title}</td>
              <td>{item.description}</td>
              <td
                onClick={() => handleUpdateBtn(index)}
                style={{ color: "blue", textDecoration: "underline" }}
              >
                Update
              </td>
              <td className="delete-cell" onClick={() => deleteRow(index)}>
                X
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan={4}>No data available</td>
          </tr>
        )}
      </tbody>
    </table>
  );
};

export default Table;
