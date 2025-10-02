import { Routes, Route, useNavigate } from "react-router-dom";

function Home() {
  return (
    <div className="home">
      <h2>Home Page</h2>
      <p>Made with love, to be loved.</p>
    </div>
  );
}
function About() {
  return (
    <div className="about">
      <h2>About Page</h2>
      <p>
        Plush n' Blush is an independent business that sells high-quality,
        handmade plushies made from the finest materials, crafted with care to
        provide comfort, charm, and lasting joy.
      </p>
      <p>
        All designs are created and owned by Plush n' Blush and are not
        referenced from any sources or IPs.
      </p>
    </div>
  );
}
function Product() {
  return (
    <div className="product">
      <h2>Product Page</h2>
      <p>Call 0965 511 8254 for inquiries on availability and reservation</p>
    </div>
  );
}

function UserDashboard() {
  const navigate = useNavigate(); //page navitaion
  const goToLogin = () => {
    navigate("/login");
  };

  return (
    <div className="user-dashboard-container">
      <h1>Welcome to Plush n' Blush</h1>

      <nav className="user-dashboard-nav">
        {/* Navigation Buttons */}
        <button /* Home */
          type="button"
          className="home"
          onClick={() => navigate("/user/dashboard")}
        >
          Home
        </button>

        <button /* About */
          type="button"
          className="about"
          onClick={() => navigate("/user/dashboard/about")}
        >
          About
        </button>

        <button /* Product */
          type="button"
          className="product"
          onClick={() => navigate("/user/dashboard/product")}
        >
          Product
        </button>
      </nav>

      <div className="user-dashboard-content">
        <Routes>
          {/* Routing to go to specific link */}
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="product" element={<Product />} />
        </Routes>
      </div>

      <div className="button-group-user-dashboard">
        <button type="button" className="logout" onClick={goToLogin}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default UserDashboard;
