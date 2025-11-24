// Import React and stylesheet
import React from "react";
// Import component CSS
import "./User.css";

// Helper: convert primitive value to string or "null"
const formatPrimitive = (v) => {
  // Return "null" for undefined/null
  if (v === undefined || v === null) return "null";
  // Convert to string
  return String(v);
};

// Render a cell value depending on type and column
const renderValue = (col, v) => {
  // If value missing, show styled "null"
  if (v === undefined || v === null) return <span className="null">null</span>;

  // If value is an object, handle nested display
  if (typeof v === "object") {
    // If column is address or company, render improved nested block
    if (col === "address" || col === "company") {
      return (
        // Nested container with class based on column
        <div className={`nested ${col}`}>
          {Object.entries(v).map(([k, val]) => (
            // One row per nested key
            <div className="nested-row" key={k}>
              {/* nested key label */}
              <span className="nested-key">{k}:</span>
              {/* nested value */}
              <span className="nested-val">
                {typeof val === "object" ? JSON.stringify(val) : String(val)}
              </span>
            </div>
          ))}
        </div>
      );
    }
    // Default: pretty-printed JSON for other objects
    return <pre className="json">{JSON.stringify(v, null, 2)}</pre>;
  }

  // Primitive: format and return
  return formatPrimitive(v);
};

// Main component: accepts data (array or object) or single user via user prop
export default function User({ data = {}, user = undefined }) {
  // Choose payload: user (if provided) else data
  const payload = user !== undefined ? user : data;

  // If payload is an array, build table with dynamic columns
  if (Array.isArray(payload)) {
    // Collect unique columns from all rows
    const columns = Array.from(
      new Set(payload.flatMap((item) => Object.keys(item || {})))
    );
    return (
      // wrapper for responsive table
      <div className="user-table-wrap">
        {/* table element */}
        <table className="user-table">
          <thead>
            <tr>
              {/* render table headers */}
              {columns.map((col) => (
                <th key={col}>{col}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {/* render rows */}
            {payload.map((row, i) => (
              <tr key={i} className="user-row">
                {columns.map((col) => (
                  <td
                    // each cell has data-label for responsive cards
                    key={col}
                    data-label={col}
                    className={`value-cell col-${col.replace(/[^\w]/g, "-")}`}
                  >
                    {/* render cell value with nested handling */}
                    {renderValue(col, row ? row[col] : null)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  // If payload is an object: show key/value table
  const keys = Object.keys(payload || {});
  return (
    <div className="user-table-wrap">
      {/* simple key/value table */}
      <table className="user-table">
        <thead>
          <tr>
            <th>Clé</th>
            <th>Valeur</th>
          </tr>
        </thead>
        <tbody>
          {/* handle empty object */}
          {keys.length === 0 ? (
            <tr>
              <td colSpan="2">Aucune donnée</td>
            </tr>
          ) : (
            // render each key as a row
            keys.map((k) => (
              <tr key={k}>
                <td className="key-cell">{k}</td>
                <td className="value-cell">{renderValue(k, payload[k])}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
