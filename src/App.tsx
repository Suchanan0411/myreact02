import React, { useState } from "react";
import "./index.css";

type Member = {
  id: number;
  prefix: string;
  firstName: string;
  lastName: string;
  photo: string; // base64 string
  history: string;
  position: string;
  ministry: string;
  party: string;
};

export default function App() {
  const [members, setMembers] = useState<Member[]>([]);
  const [form, setForm] = useState({
    prefix: "",
    firstName: "",
    lastName: "",
    photoFile: null as File | null,
    photoPreview: "",
    history: "",
    position: "",
    ministry: "",
    party: "",
  });
  const [editId, setEditId] = useState<number | null>(null);
  const [message, setMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    if (e.target.name === "photoFile" && e.target instanceof HTMLInputElement && e.target.files) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setForm({ ...form, photoFile: file, photoPreview: reader.result as string });
      };
      if (file) reader.readAsDataURL(file);
    } else {
      setForm({ ...form, [e.target.name]: e.target.value });
    }
  };

  const handleAdd = () => {
    if (!form.firstName.trim() || !form.lastName.trim() || !form.prefix.trim()) {
      alert("กรุณากรอกคำนำหน้า, ชื่อ และนามสกุล");
      return;
    }

    const newMember: Member = {
      id: editId ?? Date.now(),
      prefix: form.prefix,
      firstName: form.firstName,
      lastName: form.lastName,
      photo: form.photoPreview,
      history: form.history,
      position: form.position,
      ministry: form.ministry,
      party: form.party,
    };

    if (editId !== null) {
      setMembers(members.map((m) => (m.id === editId ? newMember : m)));
      setEditId(null);
      setMessage("แก้ไขสมาชิกสำเร็จ!");
    } else {
      setMembers([...members, newMember]);
      setMessage("เพิ่มสมาชิกสำเร็จ!");
    }

    setForm({
      prefix: "",
      firstName: "",
      lastName: "",
      photoFile: null,
      photoPreview: "",
      history: "",
      position: "",
      ministry: "",
      party: "",
    });

    setTimeout(() => setMessage(""), 3000);
  };

  const handleEdit = (id: number) => {
    const member = members.find((m) => m.id === id);
    if (member) {
      setForm({ ...member, photoFile: null, photoPreview: member.photo });
      setEditId(id);
    }
  };

  const handleDelete = (id: number) => {
    setMembers(members.filter((m) => m.id !== id));
  };

  return (
    <div className="container">
      <h1 className="title">ทำเนียบสมาชิกสภาผู้แทนราษฎร</h1>

      {message && <div style={{ marginBottom: "16px", color: "#16a34a", fontWeight: 600 }}>{message}</div>}

      <select name="prefix" className="input-box" value={form.prefix} onChange={handleChange}>
        <option value="">เลือกคำนำหน้า</option>
        <option value="นาย">นาย</option>
        <option value="นาง">นาง</option>
        <option value="นางสาว">นางสาว</option>
      </select>

      <input name="firstName" placeholder="ชื่อ" className="input-box" value={form.firstName} onChange={handleChange} />
      <input name="lastName" placeholder="นามสกุล" className="input-box" value={form.lastName} onChange={handleChange} />

      <input type="file" accept="image/*" name="photoFile" className="input-box" onChange={handleChange} />
      {form.photoPreview && (
        <img src={form.photoPreview} alt="preview" style={{ width: "100px", marginBottom: "12px", borderRadius: "8px" }} />
      )}

      <textarea name="history" placeholder="ประวัติการทำงาน / ผลงานที่ผ่านมา" className="input-box" value={form.history} onChange={handleChange}></textarea>
      <input name="position" placeholder="ตำแหน่งรัฐมนตรี" className="input-box" value={form.position} onChange={handleChange} />
      <input name="ministry" placeholder="กระทรวง" className="input-box" value={form.ministry} onChange={handleChange} />
      <input name="party" placeholder="สังกัดพรรคการเมือง" className="input-box" value={form.party} onChange={handleChange} />

      <button className="btn-gradient" onClick={handleAdd}>{editId !== null ? "บันทึกการแก้ไข" : "เพิ่มสมาชิก"}</button>

      {members.length > 0 && (
        <table className="table">
          <thead>
            <tr>
              <th>ชื่อ-สกุล</th>
              <th>ตำแหน่ง / กระทรวง</th>
              <th>พรรค</th>
              <th>ประวัติ / ผลงาน</th>
              <th>รูปถ่าย</th>
              <th>จัดการ</th>
            </tr>
          </thead>
          <tbody>
            {members.map((m) => (
              <tr key={m.id}>
                <td>{m.prefix} {m.firstName} {m.lastName}</td>
                <td>{m.position} / {m.ministry}</td>
                <td>{m.party}</td>
                <td>{m.history}</td>
                <td>{m.photo ? <img src={m.photo} alt="photo" style={{ width: "60px", borderRadius: "8px" }} /> : "-"}</td>
                <td>
                  <button className="btn-edit" onClick={() => handleEdit(m.id)}>แก้ไข</button>
                  <button className="btn-delete" onClick={() => handleDelete(m.id)}>ลบ</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
