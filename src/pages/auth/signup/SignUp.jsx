import React,{ useState } from "react";
import { useNavigate } from "react-router-dom";

const SignUp = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const registerUser = (e) => {
    e.preventDefault();
    alert("Registered successfully!");
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-6">
      <div className="max-w-md w-full bg-white shadow-lg rounded-xl p-8">
        <h2 className="text-3xl font-bold text-center text-blue-600">Create Account</h2>

        <form onSubmit={registerUser} className="mt-6 space-y-5">
          <Input label="Name" type="text" value={name} setValue={setName} />
          <Input label="Email" type="email" value={email} setValue={setEmail} />
          <Input label="Password" type="password" value={password} setValue={setPassword} />

          <button
            type="submit"
            className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Register
          </button>
        </form>

        <p className="text-center mt-4 text-gray-600">
          Already have an account?
          <a href="/login" className="text-blue-600 ml-1">Login</a>
        </p>
      </div>
    </div>
  );
};

const Input = ({ label, type, value, setValue }) => (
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

export default SignUp;
