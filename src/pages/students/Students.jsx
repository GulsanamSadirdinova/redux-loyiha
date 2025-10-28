import { useSelector, useDispatch } from "react-redux";
import { deleteStudent,updateStudent } from "../../redux/studentSlice";
import { useState } from "react";
import "./Students.css";

export default function Students() {
  const { list } = useSelector((state) => state.students);
  const dispatch = useDispatch();
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({});

  const handleEdit = (student) => {
    setEditId(student.id);
    setEditData(student);
  };

  const handleSave = () => {
    dispatch(updateStudent(editData));
    setEditId(null);
  };

  const handleChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  return (
    <div className="students">
      <h2>Students List</h2>
      <table>
        <thead>
          <tr>
            <th>Image</th><th>Name</th><th>Email</th><th>Phone</th><th>Enroll</th><th>Date</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
        
          {list.map((s) => (
            <tr key={s.id}>
              {editId === s.id ? (
                <>
                <td><input name="img" value={editData.img} onChange={handleChange}  placeholder="Image URL"></input></td>
                  <td><input name="name" value={editData.name} onChange={handleChange} /></td>
                  <td><input name="email" value={editData.email} onChange={handleChange} /></td>
                  <td><input name="phone" value={editData.phone} onChange={handleChange} /></td>
                  <td><input name="enroll" value={editData.enroll} onChange={handleChange} /></td>
                  <td><input name="date" value={editData.date} onChange={handleChange} /></td>
                  <td>
                    <button onClick={handleSave}>edit</button>
                    <button onClick={() => setEditId(null)}>❌</button>
                  </td>
                </>
              ) : (
                <>
                  <td>
                    <img
                      src={s.img || "https://i.pravatar.cc/100"}
                      alt={s.name}
                      width="50"
                      height="50"
                      style={{ borderRadius: "50%" }}
                      />
                  </td>
                  <td>{s.name}</td>
                  <td>{s.email}</td>
                  <td>{s.phone}</td>
                  <td>{s.enroll}</td>
                  <td>{s.date}</td>
                  <td>
                    <button onClick={() => handleEdit(s)}>✏️</button>
                    <button onClick={() => dispatch(deleteStudent(s.id))}>🗑</button>
                  </td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
