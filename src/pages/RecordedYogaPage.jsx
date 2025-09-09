// src/pages/RecordedYogaPage.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

function RecordedYogaPage() {
  const navigate = useNavigate();

  // Check login status (this is just a basic example using localStorage)
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  React.useEffect(() => {
    if (!isLoggedIn) {
      navigate("/LoginPage"); // Redirect if not logged in
    }
  }, [isLoggedIn, navigate]);

  return (
    <div className="container py-5">
      <h1 className="text-center mb-4">Online Recorded Yoga Videos</h1>
      <p className="text-center">
        Enjoy our collection of pre-recorded yoga sessions, available anytime.
      </p>

      <div className="row g-4 mt-4">
        {/* Example video 1 */}
        <div className="col-md-6">
          <div className="card">
            <video
              src="/videos/yoga1.mp4"
              controls
              className="card-img-top"
            ></video>
            <div className="card-body">
              <h5 className="card-title">Morning Yoga Flow</h5>
              <p className="card-text">
                A gentle 30-minute yoga session to start your day.
              </p>
            </div>
          </div>
        </div>

        {/* Example video 2 */}
        <div className="col-md-6">
          <div className="card">
            <video
              src="/videos/yoga2.mp4"
              controls
              className="card-img-top"
            ></video>
            <div className="card-body">
              <h5 className="card-title">Relaxing Evening Yoga</h5>
              <p className="card-text">
                Unwind and stretch with this calming evening session.
              </p>
            </div>
          </div>
        </div>

        {/* Add more videos as needed */}
      </div>
    </div>
  );
}

export default RecordedYogaPage;
