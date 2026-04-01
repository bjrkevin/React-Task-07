import { useEffect, useState } from "react";
import "./UsersTable.css";
function UsersTable() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <div>
      <h2>User Details</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Website</th>
            <th>Company</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.name}</td>

              <td>
                <a href={`mailto:${user.email}`} style={{ color: "blue" }}>
                  {user.email}
                </a>
              </td>

              <td>{user.phone}</td>

              <td>
                <a
                  href={`https://${user.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "green", textDecoration: "underline" }}
                >
                  {user.website}
                </a>
              </td>

              <td>
                <span
                  style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    borderRadius: "5px",
                  }}
                >
                  {user.company.name}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UsersTable;