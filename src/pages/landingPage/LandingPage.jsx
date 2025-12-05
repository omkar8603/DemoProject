import { Link } from "react-router-dom";
import NavBar from "../../components/common/NavBar";
import React from "react";

const LandingPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />

      {/* HERO */}
      <section className="flex flex-col md:flex-row items-center justify-between px-10 mt-16">
        <div className="max-w-xl">
          <h2 className="text-5xl font-extrabold leading-tight">
            Fast. Reliable. <span className="text-blue-600">Courier Service</span>
          </h2>

          <p className="text-gray-600 mt-4 text-lg">
            Get your packages delivered quickly and safely with real-time tracking.
          </p>

          <div className="flex gap-4 mt-8">
            <Link
              to="/login"
              className="px-6 py-3 bg-blue-600 text-white rounded-lg text-lg hover:bg-blue-700"
            >
              Get Started
            </Link>

            <Link
              to="/register"
              className="px-6 py-3 border border-blue-600 text-blue-600 rounded-lg text-lg hover:bg-blue-100"
            >
              Create Account
            </Link>
          </div>
        </div>

        <img
          src="https://cdni.iconscout.com/illustration/premium/thumb/courier-boy-delivering-parcel-illustration-download-in-svg-png-gif-file-formats--delivery-man-smiling-box-pack-logistics-packages-cartoon-characters-illustrations-5024628.png"
          alt="Courier Hero"
          className="w-full max-w-md mt-10 md:mt-0"
        />
      </section>

      {/* FEATURES */}
      <section className="mt-20 px-10">
        <h3 className="text-3xl font-bold text-center">Our Features</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mt-10">
          <Feature title="Real-Time Tracking" desc="Track your parcels live using GPS." />
          <Feature title="Fast Delivery" desc="Lightning-fast delivery across cities." />
          <Feature title="Secure Packaging" desc="Handled safely by trained staff." />
        </div>
      </section>

      <footer className="mt-20 py-6 bg-gray-100 text-center text-gray-600">
        © {new Date().getFullYear()} CourierX. All rights reserved.
      </footer>
    </div>
  );
};

// Feature Card Component
const Feature = ({ title, desc }) => (
  <div className="bg-white shadow p-6 rounded-xl text-center hover:shadow-lg transition">
    <h4 className="text-xl font-semibold">{title}</h4>
    <p className="text-gray-600 mt-2">{desc}</p>
  </div>
);

export default LandingPage;
