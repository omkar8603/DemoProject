import { Link } from "react-router-dom";
import React from "react";
const NavBar = () => {
    return (
        <nav className="w-full bg-white shadow px-8 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-blue-600">CourierX</h1>

            <div className="flex gap-6">
                <Link className="text-gray-700 hover:text-blue-600" to="/">Home</Link>
                <Link className="text-gray-700 hover:text-blue-600" to="/login">Login</Link>
                <Link
                    to="/register"
                    className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
                >
                    Register
                </Link>
            </div>
        </nav>
    );
};

export default NavBar;
