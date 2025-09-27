import React from "react";
import { Link } from "react-router-dom";

function SignUp() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="bg-white p-8 rounded-xl shadow-soft w-full max-w-md">
        <h2 className="text-2xl font-bold text-primary-dark mb-6 text-center">Signup</h2>
        <form>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full mb-4 px-4 py-2 border rounded-lg"
          />
          <input
            type="password"
            placeholder="Create a password"
            className="w-full mb-4 px-4 py-2 border rounded-lg"
          />
          <input
            type="password"
            placeholder="Confirm your password"
            className="w-full mb-4 px-4 py-2 border rounded-lg"
          />
          <button
            type="submit"
            className="w-full bg-[#8B4513] hover:bg-[#A0522D] text-white py-2 rounded-lg"
          >
            Signup
          </button>
        </form>
        <p className="mt-4 text-center text-sm">
          Already have an account?{" "}
          <Link to="/signin" className="text-primary hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default SignUp;