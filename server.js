
import express from "express";
import db from "./database/db.js";

const app = express();
app.use(express.json());


// get all students 
app.get("/api/students", async function (req, res){
  const [rows] = await db.execute("SELECT * FROM students");
  return res.json(rows);
});



// get one student 
app.get("/api/students/:id", async function (req, res) {
  const [rows] = await db.execute("SELECT * FROM Students WHERE id = ?", [req.params.id]);
    res.json(rows[0]);

});



// add a new student
app.post("/api/students", async function (req, res) {
  const { name, email, phone, addres,role,coures } = req.body;

  
  if (
  !name ||
  !email ||
  !phone ||
  !addres ||
  !role ||
  coures === undefined ||
  coures === null
) {
  
    return res.status(400).json({
      error: "A student needs a name, an email, a phone,an addres,a role,and a coures(a number)"
    });
  }

  
  const [result] = await db.execute(
    "INSERT INTO students (name, email, phone, addres,role,coures) VALUES (?, ?, ?, ?,?,?)",
    [name, email, phone, addres,role,coures]
  );

  // Reply with 201 Created and the new student
  res.status(201).json({
    id: result.insertId,
    name,
    email,
    phone,
    addres,
    role,
    coures

  });
});


// delete a student 
app.delete("/api/students/:id", async function (req, res) {
  const [result] = await db.execute(
    "DELETE FROM students WHERE id = ?",
    [req.params.id]
  );

  if (result.affectedRows === 0) {
    return res.status(404).json({
      error: "Student not found"
    });
  }

  res.status(204).end();
});

// Search/filter a studet.

app.get("/api/search", async (req, res) => {
  const search = req.query.name;

  const [rows] = await db.execute(
    "SELECT * FROM students WHERE name LIKE ?",
    [`%${search}%`]
  );

  res.json(rows);
});


// update a student 
app.put("/api/students/:id", async function (req, res) {
  const { name, email, phone, addres, role, coures } = req.body;

  const [result] = await db.execute(
    "UPDATE students SET name = ?, email = ?, phone = ?, addres = ?, role = ?, coures = ? WHERE id = ?",
    [name, email, phone, addres, role, coures, req.params.id]
  );

  if (result.affectedRows === 0) {
    return res.status(404).json({
      error: "Student not found"
    });
  }

  res.json({
    message: "Student updated successfully"
  });
});


app.listen(5000, function () {
  console.log("Students management system running  on http://localhost:5000");
});
