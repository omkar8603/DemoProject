import React ,{ useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // MOCK role logic (until backend ready)
    let role = "customer";
    if (email.includes("staff")) role = "delivery_staff";
    if (email.includes("manager")) role = "manager";
    if (email.includes("admin")) role = "admin";

    login({ name: "User" }, "mock-token", role);
    navigate(`/${role}/dashboard`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-6">
      <div className="max-w-md w-full bg-white shadow-lg rounded-xl p-8">
        <h2 className="text-3xl font-bold text-center text-blue-600">Login</h2>

        {error && <p className="text-red-500 text-center mt-4">{error}</p>}

        <form onSubmit={handleLogin} className="mt-6 space-y-5">
          <InputField label="Email" type="email" value={email} setValue={setEmail} />
          <InputField
            label="Password"
            type="password"
            value={password}
            setValue={setPassword}
          />

          <button
            type="submit"
            className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Login
          </button>
        </form>

        <p className="text-center mt-4 text-gray-600">
          Don’t have an account?
          <a href="/register" className="text-blue-600 ml-1">Register</a>
        </p>
      </div>
    </div>
  );
};

const InputField = ({ label, type, value, setValue }) => (
  <label className="block">
    <span className="text-gray-700">{label}</span>
    <input
      type={type}
      className="mt-1 w-full border rounded-lg p-2 focus:ring focus:ring-blue-300"
      value={value}
      onChange={(e) => setValue(e.target.value)}
      required
    />
  </label>
);

export default Login;
