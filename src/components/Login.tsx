import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate(); //page navitaion

  const goToSignup = () => { //navigate to signup page
    navigate("/signup");
  };
  const goToUserDashboard = () => { //navigate to user dashboard page
    navigate("/user/dashboard");
  }

  return (
    <div className="login-container">
      <h1>Login</h1>

      <form className="login-form"> 
        <input type="text" placeholder="Username" />
        <input type="password" placeholder="Password" />

        <div className="button-group-login">
          <button type="button" className="login"
            onClick={goToUserDashboard}>
            Login
          </button>

          <button type="button" className="signup"
            onClick={goToSignup}>
            Sign Up
          </button>

        </div>
      </form>
    </div>
  );
}

export default Login;
