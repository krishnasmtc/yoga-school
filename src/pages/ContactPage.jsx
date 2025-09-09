import { Link } from "react-router-dom";
import React, { useState } from "react";

function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  // handle input change
  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData({ ...formData, [id]: value });
  };

  // validation
  const validate = () => {
    let newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Please enter your name";
    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (!formData.subject.trim()) newErrors.subject = "Please enter a subject";
    if (!formData.message.trim()) newErrors.message = "Please enter your message";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // submit form
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      // ✅ save to localStorage
      const existing = JSON.parse(localStorage.getItem("contactData")) || [];
      localStorage.setItem("contactData", JSON.stringify([...existing, formData]));

      alert("Message saved successfully ✅");

      // clear form
      setFormData({ name: "", email: "", subject: "", message: "" });
      setErrors({});
    }
  };

  return (
    <>
      <div className="banner">
        <picture>
          <img src="img/about-two.jpg" alt="banner" />
        </picture>
        <div className="overlay-about">
          <div className="container h-100">
            <div className="row h-100 align-items-center">
              <div className="col-12">
                <nav aria-label="breadcrumb">
                  <ul className="breadcrumb">
                    <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                    <li className="breadcrumb-item active" aria-current="page">contact us</li>
                  </ul>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="contact">
        <div className="container">
          <div className="row">
            {/* form column */}
            <div className="col-md-6 contact-col">
              <div className="contact-form">
                <form id="contactForm" onSubmit={handleSubmit}>
                  <div className="form-row row ">
                    <div className="control-group col-md-6 pb-3">
                      <input
                        type="text"
                        className="form-control"
                        id="name"
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={handleChange}
                      />
                      {errors.name && <p className="text-error-message">{errors.name}</p>}
                    </div>
                    <div className="control-group col-md-6 pb-3">
                      <input
                        type="email"
                        className="form-control"
                        id="email"
                        placeholder="Your Email"
                        value={formData.email}
                        onChange={handleChange}
                      />
                      {errors.email && <p className="text-error-message">{errors.email}</p>}
                    </div>
                  </div>
                  <div className="control-group pb-3">
                    <input
                      type="text"
                      className="form-control"
                      id="subject"
                      placeholder="Subject"
                      value={formData.subject}
                      onChange={handleChange}
                    />
                    {errors.subject && <p className="text-error-message">{errors.subject}</p>}
                  </div>
                  <div className="control-group pb-3">
                    <textarea
                      className="form-control"
                      id="message"
                      rows="5"
                      placeholder="Message"
                      value={formData.message}
                      onChange={handleChange}
                    />
                    {errors.message && <p className="text-error-message">{errors.message}</p>}
                  </div>
                  <div className="button">
                    <button type="submit" id="sendMessageButton">Send Message</button>
                  </div>
                </form>
              </div>
            </div>

            {/* map column */}
            <div className="col-md-6 contact-col">
              <div className="contact-map">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d12623.52751148822!2d-122.47260557388145!3d37.72245039905841!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1s220%2C+San+Francisco%2C+California%2C+USA!5e0!3m2!1sen!2sbd!4v1555690883913!5m2!1sen!2sbd"
                  style={{ border: 0 }}
                  allowFullScreen
                  title="map"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ContactPage;
