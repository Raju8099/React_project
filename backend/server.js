const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5000;

let users = [];
let idCounter = 1;

// GET all users
app.get("/users", (req, res) => {
  res.json(users);
});

// ADD user
app.post("/users", (req, res) => {
  const { name, email, phone } = req.body;

  if (!name || !email || !phone) {
    return res.status(400).json({ message: "All fields required" });
  }

  const newUser = {
    id: idCounter++,
    name,
    email,
    phone,
  };

  users.push(newUser);
  res.json(newUser);
});

// UPDATE user
app.put("/users/:id", (req, res) => {
  const { id } = req.params;
  const { name, email, phone } = req.body;

  users = users.map((user) =>
    user.id == id
      ? { ...user, name, email, phone }
      : user
  );

  res.json({ message: "User updated" });
});

// DELETE user
app.delete("/users/:id", (req, res) => {
  const { id } = req.params;

  users = users.filter((user) => user.id != id);

  res.json({ message: "User deleted" });
});

app.listen(PORT, () => {
  console.log("Server running on port 5000");
});
