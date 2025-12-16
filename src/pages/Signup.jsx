import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Signup() {
  const [form, setForm] = useState({});
  const { signup } = useAuth();
  const navigate = useNavigate();

  function handleSubmit() {
    signup(form);
    navigate("/login");
  }

  return (
    <div>
      <h2>Signup</h2>
      <input placeholder="Name" onChange={e => setForm({ ...form, name: e.target.value })} />
      <input placeholder="Email" onChange={e => setForm({ ...form, email: e.target.value })} />
      <input placeholder="Password" onChange={e => setForm({ ...form, password: e.target.value })} />
      <input placeholder="Phone" onChange={e => setForm({ ...form, phone: e.target.value })} />
      <input placeholder="City" onChange={e => setForm({ ...form, city: e.target.value })} />
      <button onClick={handleSubmit}>Signup</button>
    </div>
  );
}
