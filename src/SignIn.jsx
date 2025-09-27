import React from "react";
import { Link } from "react-router-dom";

function SignIn() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="bg-white p-8 rounded-xl shadow-soft w-full max-w-md">
        <h2 className="text-2xl font-bold text-primary-dark mb-6 text-center">Login</h2>
        <form>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full mb-4 px-4 py-2 border rounded-lg"
          />
          <input
            type="password"
            placeholder="Enter your password"
            className="w-full mb-4 px-4 py-2 border rounded-lg"
          />
          <div className="text-right text-sm mb-4">
            <Link to="/forgot-password" className="text-primary hover:underline">
              Forgot password?
            </Link>
          </div>
          <button
            type="submit"
            className="w-full bg-[#8B4513] hover:bg-[#A0522D] text-white py-2 rounded-lg"
          >
            Login
          </button>
        </form>
        <p className="mt-4 text-center text-sm">
          Don't have an account?{" "}
          <Link to="/signup" className="text-primary hover:underline">
            Signup
          </Link>
        </p>
      </div>
    </div>
  );
}

export default SignIn;