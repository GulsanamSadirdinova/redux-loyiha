import { useState } from "react";
import { useDispatch } from "react-redux";
import { addStudent } from "../../redux/studentSlice";
import "./Home.css";

export default function Home() {
  const dispatch = useDispatch();
  const [student, setStudent] = useState({
    id: Date.now(),
    name: "",
    email: "",
    phone: "",
    enroll: "",
    date: "",
    img: "https://i.pravatar.cc/100",
  });

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (student.name && student.email) {
      dispatch(addStudent({ ...student, id: Date.now() }));
      setStudent({ id: Date.now(), name: "", email: "", phone: "", enroll: "", date: "" });
      
    }
  };

  return (
  <div className="home">

    <h2>Students List</h2>
    
  
  
      <form onSubmit={handleSubmit}>
        <input name="name" value={student.name} onChange={handleChange} placeholder="Name" />
        <input name="email" value={student.email} onChange={handleChange} placeholder="Email" />
        <input name="phone" value={student.phone} onChange={handleChange} placeholder="Phone" />
        <input name="enroll" value={student.enroll} onChange={handleChange} placeholder="Enroll Number" />
        <input type="date" name="date" value={student.date} onChange={handleChange} />
        <button type="submit">Add Student</button>
      </form>
    </div>
  );
}
