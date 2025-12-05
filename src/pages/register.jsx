import { useState } from "react";
import { Link } from "react-router-dom";
import "./register.css"
// import { useNavigate } from "react-router-dom";

export function Register() {
    // let navigate = useNavigate();
  const [form, setForm] = useState({name: "", email: "", password: ""});

  const [message, setMessage] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleRegister(e) {
    e.preventDefault();

    try {
      
      let res = await fetch(
        "https://project-1-728e4-default-rtdb.firebaseio.com/users.json"
      );
      let data = await res.json();

      let usersArray = data ? Object.values(data) : [];
      let newIndex = usersArray.length; 
      let newId = newIndex + 1;

      let newUser = {
        id: newId,
        name: form.name,
        email: form.email,
        password: form.password,
        favMatch: {
          placeholder: false
        }
      };

      await fetch(
        `https://project-1-728e4-default-rtdb.firebaseio.com/users/${newIndex}.json`,
        {
          method: "PUT", 
          body: JSON.stringify(newUser)
        }
      );

      setMessage("Registration successful!");
      alert("Registration successful!");
      setForm({ name: "", email: "", password: "" });
      navigate('/');

    } catch (error) {
      console.log(error);
      setMessage("Something went wrong!");
    }
  }

  return (
    <div className="container mt-5 " style={{ maxWidth: "400px", backgroundColor:"white" , padding:"30px" , borderRadius:"20px" }}>
      <h2 className="text-center">Register</h2>

      <form onSubmit={handleRegister} className="mt-4">

        <div className="mb-3">
          <label className="form-label">Name</label>
          <input
            type="text"
            name="name"
            className="form-control"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            name="email"
            className="form-control"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            type="password"
            name="password"
            className="form-control"
            value={form.password}
            onChange={handleChange}
            required
          />
        </div>

        <button className="btn btn-primary w-100" type="submit">
          Register
        </button>
      </form>
      <p className="text-center mt-3">
          Already have an account?{" "}
          <Link to="/">Login</Link>
        </p>

      {message && (
        <div className="alert alert-info text-center mt-3">{message}</div>
      )}
    </div>
  );
}
