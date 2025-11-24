// Import axios for HTTP requests
import axios from "axios";
// Import React and hooks
import React, { useState, useEffect } from "react";
// Import User component to render table
import User from "./User";
// Component that fetches and displays list of users
const UserList = () => {
  // State: users array
  const [users, setUsers] = useState([]);
  // Effect: fetch users on mount
  useEffect(() => {
    // Async fetch function
    const fetchUsers = async () => {
      try {
        // Request users from jsonplaceholder
        const response = await axios.get(
          "https://jsonplaceholder.typicode.com/users"
        );
        // Save response data to state
        setUsers(response.data);
      } catch (error) {
        // Log fetch errors
        console.error("Error fetching users:", error);
      }
    };
    // Call fetch
    fetchUsers();
  }, []); // empty deps => run once
  return (
    // Container
    <div>
      {/* Header with title and meta */}
      <header className="user-list-header">
        {/* Page title */}
        <h2 className="user-list-title">Liste des Utilisateurs</h2>
        {/* Meta area: count + hint */}
        <div className="user-list-meta">
          <span className="user-count">{users.length} utilisateurs</span>
          <small className="user-hint">Données de jsonplaceholder</small>
        </div>
      </header>
      {/* Render the whole users array in User component */}
      <User data={users} />
    </div>
  );
};

// Export component
export default UserList;
