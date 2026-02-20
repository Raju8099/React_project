import { useState, useEffect } from "react";
import axios from "axios";

function Users() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [editId, setEditId] = useState(null);

  const API = "http://localhost:5000/users";

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    const res = await axios.get(API);
    setUsers(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      await axios.put(`${API}/${editId}`, { name, email, phone });
      setEditId(null);
    } else {
      await axios.post(API, { name, email, phone });
    }
    setName("");
    setEmail("");
    setPhone("");
    fetchUsers();
  };

  const handleEdit = (user) => {
  setName(user.name);
  setEmail(user.email);
  setPhone(user.phone);
  setEditId(user.id);
};

  const handleDelete = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchUsers();
  };

  return (
    <div>
      <h2>User CRUD</h2>

      <form onSubmit={handleSubmit}>
          <input
           type="text"
           placeholder="Name"
           value={name}
           onChange={(e) => setName(e.target.value)}
           required
         />
	  <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />

        <button type="submit">
          {editId ? "Update" : "Add"}
        </button>
      </form>

      <hr />

      {users.map((user) => (
        <div key={user.id}>
          {user.name} | {user.email} | {user.phone}
          <button onClick={() => handleEdit(user)}>Edit</button>
          <button onClick={() => handleDelete(user.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default Users;
