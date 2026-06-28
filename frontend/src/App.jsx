import { useState } from "react";
import axios from "axios";

function App() {
  const [name, setName] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");
  const [year, setYear] = useState("");

  const addStudent = async () => {
    try {
      await axios.post("http://localhost:5000/students", {
        name,
        rollNo,
        email,
        department,
        year,
      });

      alert("Student Added Successfully!");

      setName("");
      setRollNo("");
      setEmail("");
      setDepartment("");
      setYear("");
    } catch (error) {
      alert("Error Adding Student");
      console.log(error);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h1>Student Information Portal</h1>

      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br /><br />

      <input
        type="text"
        placeholder="Roll No"
        value={rollNo}
        onChange={(e) => setRollNo(e.target.value)}
      />
      <br /><br />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /><br />

      <input
        type="text"
        placeholder="Department"
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
      />
      <br /><br />

      <input
        type="number"
        placeholder="Year"
        value={year}
        onChange={(e) => setYear(e.target.value)}
      />
      <br /><br />

      <button onClick={addStudent}>Add Student</button>
    </div>
  );
}

export default App;