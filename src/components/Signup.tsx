import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate(); //page navitaion

  const goToLogin = () => {
    //navigate to login page
    navigate("/login");
  };

  return (
    <div className="signup-container">
      <h1>Create Account</h1>

      <form className="signup-form">
        <input type="email" placeholder="Email" />
        <input type="text" placeholder="Username" />
        <input type="password" placeholder="Password" />

        <div className="button-group-signup">
          <button type="button" className="create-account" onClick={goToLogin}>
            Create Account
          </button>
        </div>

        <p>
          Already have an account?{" "}
          <a href="/login" className="login-link">
            Login
          </a>
        </p>
      </form>
    </div>
  );
}

export default Signup;
