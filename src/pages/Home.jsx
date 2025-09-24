<section className="bg-background py-12 px-6">
  <h2 className="text-3xl font-bold text-primary mb-2 text-center">
    Popular Recipes You Can't Miss
  </h2>
  <p className="text-muted text-center mb-10 text-lg">
    From comfort food classics to exotic flavors, our featured recipes are sure to impress.
  </p>

  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
    {/* Recipe Card 1 */}
    <div className="bg-white rounded-xl shadow-soft p-4">
      <img src="/src/assets/tomato-soup.jpg" alt="Tomato Basil Soup" className="rounded-lg mb-4" />
      <h3 className="text-xl font-semibold text-primary-dark">Creamy Tomato Basil Soup</h3>
      <p className="text-muted text-sm mb-4">
        This comforting soup is made with fresh tomatoes, aromatic basil, and a touch of cream.
      </p>
      <button className="bg-primary text-white px-4 py-2 rounded hover:bg-primary-dark transition">
        See Full Details
      </button>
    </div>

    {/* Recipe Card 2 */}
    <div className="bg-white rounded-xl shadow-soft p-4">
      <img src="/src/assets/shrimp-tacos.jpg" alt="Spicy Shrimp Tacos" className="rounded-lg mb-4" />
      <h3 className="text-xl font-semibold text-primary-dark">Spicy Shrimp Tacos</h3>
      <p className="text-muted text-sm mb-4">
        These tacos are loaded with juicy shrimp that have been marinated in a spicy blend of chili powder.
      </p>
      <button className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition">
        See Full Details
      </button>
    </div>

    {/* Recipe Card 3 */}
    <div className="bg-white rounded-xl shadow-soft p-4">
      <img src="/src/assets/chicken-parmesan.jpg" alt="Chicken Parmesan" className="rounded-lg mb-4" />
      <h3 className="text-xl font-semibold text-primary-dark">Chicken Parmesan</h3>
      <p className="text-muted text-sm mb-4">
        This classic Italian dish features tender chicken breasts coated in crispy breadcrumbs.
      </p>
      <button className="bg-primary text-white px-4 py-2 rounded hover:bg-primary-dark transition">
        See Full Details
      </button>
    </div>

    {/* Recipe Card 4 */}
    <div className="bg-white rounded-xl shadow-soft p-4">
      <img src="/src/assets/chocolate-cookies.jpg" alt="Chocolate Chip Cookies" className="rounded-lg mb-4" />
      <h3 className="text-xl font-semibold text-primary-dark">Chocolate Chip Cookies</h3>
      <p className="text-muted text-sm mb-4">
        These cookies offer the perfect balance of chewy and crispy, with plenty of rich chocolate chips.
      </p>
      <button className="bg-primary text-white px-4 py-2 rounded hover:bg-primary-dark transition">
        See Full Details
      </button>
    </div>
  </div>
</section>