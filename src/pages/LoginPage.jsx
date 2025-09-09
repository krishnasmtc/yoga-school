import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect, useContext } from "react";
import { AuthContext } from "../context/AuthContext";   
import { toast } from "react-toastify";

function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const redirectClassId = location.state?.redirectClassId || null;

  const { user, login, register } = useContext(AuthContext);
  // Track if user has registered
  const [isRegistered, setIsRegistered] = useState(false);

  useEffect(() => {
    if (user) {
      // if logged in and came from a class page, go back there
      if (redirectClassId) {
        navigate(`/YogaDetails/${redirectClassId}`);
      } else {
        navigate("/");
      }
    }
  }, [user, navigate, redirectClassId]);

  // Register handler
  const handleRegister = (e) => {
    e.preventDefault();
    const name = e.target.name.value.trim();
    const email = e.target.email.value.trim();
    const password = e.target.password.value.trim();

    if (!name || !email || !password) {
      //alert("Please fill all fields");
      toast.error("Please fill all fields");
      return;
    }

    register({ name, email, password });
    //alert("Registration successful! You can now log in.");
    toast.success("Registration successful! You can now log in.");
    setIsRegistered(true);
  };

  // Login handler
  const handleLogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value.trim();
    const password = e.target.password.value.trim();

    const success = login(email, password);

    if (success) {
      if (redirectClassId) {
        navigate(`/YogaDetails/${redirectClassId}`);
      } else {
        navigate("/");
      }
    } else {
      //alert("Invalid credentials!");
      toast.error("Invalid credentials ❌");
    }
  };

  return (
    <>
      {/* Banner */}
      <div id="class-hero">
        <picture><img src="img/about-two.jpg" alt="banner" /></picture>
        <div className="overlay-about">
          <div className="container h-100">
            <div className="row h-100 align-items-center">
              <div className="col-12">
                <nav aria-label="breadcrumb">
                  <ul className="breadcrumb">
                    <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                    <li className="breadcrumb-item active" aria-current="page">Log in</li>
                  </ul>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Login/Register Section */}
      <section id="login">
        <div className="container">
          <div className="section-header">
            <h2 className="heading-02">Login</h2>
          </div>
          <div className="row">
            {/* Show Register Form only if user not registered */}
            {!isRegistered && (
              <div className="col-lg-6 col-12 form">
                <form onSubmit={handleRegister} className="sign_up">
                  <div className="form-row row">
                    <div className="form-group col-lg-6">
                      <input name="name" type="text" className="form-control" placeholder="Your Name" required />
                    </div>
                    <div className="form-group col-lg-6">
                      <input name="email" type="email" className="form-control" placeholder="Your Email" required />
                    </div>
                  </div>
                  <div className="form-row row">
                    <div className="form-group col-lg-6">
                      <input name="password" type="password" className="form-control" placeholder="Your Password" required />
                    </div>
                    <div className="form-group col-lg-6">
                      <input type="password" className="form-control" placeholder="Repeat Your Password" required />
                    </div>
                  </div>
                  <div className="form-group col-md-12">
                    <div className="custom-control custom-checkbox">
                      <input type="checkbox" className="custom-control-input" id="remember1" />
                      <label className="custom-control-label" htmlFor="remember1">Remember me</label>
                    </div>
                  </div>
                  <div><button type="submit">Sign Up</button></div>
                   <p className="text-white sign-in-text">Already Have an account? Sign in</p>
                </form>
              </div>
            )}

            {/* Always show Login Form */}
            <div className={`col-lg-6 col-12 form ${isRegistered ? 'offset-lg-3' : ''}`}>
              <form onSubmit={handleLogin} className="sign_in_f">
                <div className="form-group">
                  <input name="email" type="email" className="form-control" placeholder="Your Email" required />
                </div>
                <div className="form-group">
                  <input name="password" type="password" className="form-control" placeholder="Your Password" required />
                </div>
                <div className="form-group">
                  <div className="custom-control custom-checkbox">
                    <input type="checkbox" className="custom-control-input" id="remember2" />
                    <label className="custom-control-label" htmlFor="remember2">Remember me</label>
                  </div>
                </div>
                <div><button type="submit">Sign In</button></div>
               
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default LoginPage;
