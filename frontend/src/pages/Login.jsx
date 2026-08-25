import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await API.post("api/token/", {
        username,
        password,
      });
      console.log("LOGIN RESPONSE:", response.data);

      localStorage.setItem("access", response.data.access);
      localStorage.setItem("refresh", response.data.refresh);

      const token = response.data.access;

const payload = JSON.parse(
  atob(token.split(".")[1])
);

localStorage.setItem("userId", payload.user_id);
localStorage.setItem("username", username);

      alert("Login Successful!");

      navigate("/");
    } catch (error) {
      alert("Invalid Username or Password");
      console.log(error.response?.data);
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "450px" }}>
      <div className="card shadow">
        <div className="card-body">

          <h2 className="text-center mb-4">
            Login
          </h2>

          <form onSubmit={handleLogin}>

            <div className="mb-3">
              <label className="form-label">
                Username
              </label>

              <input
                type="text"
                className="form-control"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">
                Password
              </label>

              <input
                type="password"
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100"
            >
              Login
            </button>

          </form>

        </div>
      </div>
    </div>
  );
}

export default Login;