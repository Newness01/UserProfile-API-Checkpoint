// src/UserList.js
import React, { useState, useEffect } from "react";
import axios from "axios";
import '../Components/UserList.css'
const UserList = () => {
  const [listOfUsers, setListOfUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setListOfUsers(response.data);
        setLoading(false);
      })
      .catch(() => {
        setError("❌ Failed to fetch users. Please try again later.");
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h3 className="loading">⏳ Loading users...</h3>;
  }

  if (error) {
    return <h3 className="error">{error}</h3>;
  }

  return (
    <div className="user-container">
      <h2>📋 User Directory</h2>
      <div className="user-grid">
        {listOfUsers.map((user) => (
          <div className="user-card" key={user.id}>
            <h3>{user.name}</h3>
            <p>✉️ {user.email}</p>
            <p>📍 {user.address.city}</p>
            <p>📞 {user.phone}</p>
            <a href={`http://${user.website}`} target="_blank" rel="noreferrer">
              🌐 {user.website}
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserList;
