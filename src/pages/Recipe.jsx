import React from 'react';
import chefImage from '../assets/chef-pizza.png'; // ✅ Make sure this path matches your folder

function Recipe() {
  return (
    <div className="min-h-screen bg-background text-muted font-sans">
      
      {/* 🟨 Top Navigation Bar */}
      <header className="w-full bg-white shadow-soft py-4 px-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-primary-dark">BiteBook</h1>
        <nav className="flex gap-8 text-muted font-medium">
          <a href="/" className="hover:text-primary-dark transition">Home</a>
          <a href="/recipes" className="hover:text-primary-dark transition">Recipes</a>
          <a href="/signin" className="hover:text-primary-dark transition">Sign In</a>
          <a href="/signup" className="hover:text-primary-dark transition">Sign Up</a>
        </nav>
      </header>

      {/* 🟨 Hero Section */}
      <section className="w-full max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 py-12 px-4 animate-fade-in">
        
        {/* Left Side: Text */}
        <div className="text-left max-w-xl">
          <h2 className="text-4xl font-extrabold text-primary-dark mb-4">
            Cook Like a Pro with Our <span className="text-yellow-500">Easy</span> and <span className="text-yellow-500">Tasty</span> Recipes
          </h2>
          <p className="text-lg text-muted mb-6">
            From quick and easy meals to gourmet delights, we have something for every taste and occasion.
          </p>
          <button className="bg-primary hover:bg-primary-dark text-white px-6 py-2 rounded-full shadow-soft">
            Explore All Recipes
          </button>
        </div>

        {/* Right Side: Chef Image */}
        <div className="w-full max-w-md">
          <img
            src={chefImage}
            alt="Chef holding pizza"
            className="rounded-lg shadow-soft"
          />
        </div>
      </section>
    </div>
  );
}

export default Recipe;