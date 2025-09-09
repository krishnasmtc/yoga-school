import { Link } from "react-router-dom";
import React, { useState } from "react";
function HomePage() {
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
            <div className="hero">
                <div className="container">
                    <div className="row align-items-md-center custom-row">
                        <div className="col-md-6">
                            <div className="hero-content-left">
                                <h1 className="brand">Every Day is a <br></br>
                                    <span className="theme_color"> Great Day </span> For Yoga
                                </h1>
                                <p className="info">Healthy Yoga is where you can find balance, harmony and energy renewal amidst
                                    the
                                    hectic bustle of everyday pressures and deadlines. Relax & enjoy a personalized day yoga
                                    experience in our comfortable sanctuary.</p>
                                <Link to="/ClassPage" className="btn">Join class</Link>
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="hero-img"><span className="gen-img"><img src="img/hero-2.png" alt="hero-img"></img></span></div>
                        </div>
                    </div>
                </div>
            </div>

            <div id="about">
                <div className="container">
                    <div className="section-header">
                        <h2 className="heading-02">yoga enhances Your Life</h2>
                        <p className="info">
                            Find peace and balance within yourself through beautiful and relaxing yoga moves.
                        </p>
                        <p className="info">
                            classNamees are specially guided by professional trainers.
                        </p>
                    </div>
                    <div className="row align-items-stretch">
                        <div className="col-lg-4 about-col-1 d-flex align-items-center">
                            <div className="about-title">
                                <h1>Welcome to Healthy Yoga</h1>
                                <Link to="/ContactPage" className="btn">Get Admission</Link>
                            </div>
                        </div>
                        <div className="col-lg-8 about-col-2">
                            <div className="row ">
                                <div className="col-12 p-0">
                                    <div className="about-img d-flex flex-wrap g-2">
                                       <span> <img src="img/ab1.jpg" alt="about yoga"/></span>
                                       <span> <img src="img/ab2.jpg" alt="about yoga"/></span>
                                        <span><img src="img/ab3.jpg" alt="about yoga"/></span>
                                    </div>
                                </div>
                            </div>
                            <div className="row about-des">
                                <div className="col-md-12 about-des-1">
                                    <p>
                                        We understand that life can be busy, which is why our class  schedule is designed with
                                        flexibility in mind. Choose from morning, afternoon, or evening sessions, both in-studio
                                        and online. With easy booking and calendar integration, you’ll never miss your favorite
                                        class  again.
                                    </p>
                                    <Link to="/ClassPage" className="btn">Join class</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div id="classes">
                <div className="container">
                    <div className="section-header">
                        <h2 className="heading-02">our bestselling yoga classes</h2>
                        <p>
                            Experience the best to become your best. Our elite team of yoga instructors is dedicated to helping
                            you achieve all your fitness and wellness goals while ensuring you enjoy every step of the online
                            yoga journey.
                        </p>
                    </div>
                    <div className="yoga-grid">
                        <div className="single-class">
                            <div className="class-img">
                                <img src="img/yoga-1.jpg" alt="yoga"></img>
                            </div>
                            <div className="class-des">
                                <h4>Morning Yoga For <br></br>
                                    Weight Loss </h4>
                                <span>1hr | $15</span>
                                <p>Start your day on the right note with our Yoga for Weight Loss (Morning) program!
                                    Specifically designed to help you burn calories, strengthen your core, and boost your
                                    metabolism.</p>
                                <Link to="/ClassPage" className="btn">Join class</Link>

                            </div>

                        </div>
                        <div className="single-class">
                            <div className="class-img">
                                <img src="img/yoga-2.jpg" alt="yoga"></img>
                            </div>
                            <div className="class-des">
                                <h4>Face Yoga</h4>
                                <span>1hr | $8</span>
                                <p>This program is designed to tone and strengthen your facial muscles, improve blood circulation, and reduce the appearance of wrinkles and fine lines — all without surgery or expensive treatments.</p>
                                <Link to="/ClassPage" className="btn">Join class</Link>

                            </div>

                        </div>
                        <div className="single-class">
                            <div className="class-img">
                                <img src="img/yoga-3.jpg" alt="yoga"></img>
                            </div>
                            <div className="class-des">
                                <h4>Dance Cardio
                                    (Yoga Dance) </h4>
                                <span>1hr | $19</span>
                                <p>This high-energy session blends fun dance moves with yoga-inspired stretches, giving you a full-body workout that’s as enjoyable as it is effective. </p>
                                <Link to="/ClassPage" className="btn">Join class</Link>
                            </div>

                        </div>
                        <div className="single-class">
                            <div className="class-img">
                                <img src="img/yoga-4.jpg" alt="yoga"></img>
                            </div>
                            <div className="class-des">
                                <h4>Slimming Yoga Evening</h4>
                                <span>1hr | $8</span>
                                <p>This evening session focuses on fat-burning yoga postures, core-strengthening exercises, and mindful breathing techniques that boost metabolism and aid digestion.</p>
                                <Link to="/ClassPage" className="btn">Join class</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div id="team">
                <div className="container">
                    <div className="section-header">
                        <h2 className="heading-02">Meet Our Teachers</h2>
                        <p>
                            At Healthy Yoga, we offer a wide range of online yoga sessions tailored to meet the unique needs and goals of individuals of all ages and body types. Our experienced instructors provide personalized guidance based on specific ailments and fitness objectives, ensuring each practice is safe, effective, and enjoyable.
                        </p>
                    </div>

                    <div className="row">
                        <div className="col-sm-6 col-md-3">
                            <div className="card card-block">
                                <div><img alt="" className="team-img" src="img/team-1.jpg"></img>
                                    <div className="card-title-wrap">
                                        <span className="card-title">Lucille D. Howard</span> <span className="card-text">Teacher</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-sm-6 col-md-3">
                            <div className="card card-block">
                                <div><img alt="" className="team-img" src="img/team-6.jpg"></img>
                                    <div className="card-title-wrap">
                                        <span className="card-title">Amy C. Brown</span> <span className="card-text">Teacher</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-sm-6 col-md-3">
                            <div className="card card-block">
                                <div><img alt="" className="team-img" src="img/team-3.jpg"></img>
                                    <div className="card-title-wrap">
                                        <span className="card-title">Loura M. Torgerson</span> <span
                                            className="card-text">Teacher</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-sm-6 col-md-3">
                            <div className="card card-block">
                                <div><img alt="" className="team-img" src="img/team-4.jpg"></img>
                                    <div className="card-title-wrap" >
                                        <span className="card-title">Mattie J. Perez</span> <span className="card-text">Teacher</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div id="subscribe">
                <div className="container">
                    <div className="section-header">
                        <h2 className="heading-02">Get Free classNamees</h2>
                        <p>
                            No matter where you are, Yoga School brings the practice to you. Join our live-streamed sessions from the comfort of your home, or visit our peaceful studio for in-person classNamees. Our platform also includes a library of recorded sessions so you can practice anytime, anywhere.
                        </p>
                    </div>
                    <div className="row">
                        <div className="col-12">
                            <div className="subscribe-form">
                                <form>
                                    <input type="email" required="required" placeholder="Enter your email here" />
                                    <button>submit</button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div id="contact">
                <div className="container">
                    <div className="section-header">
                        <h2 className="heading-02">Contact Us</h2>
                        <p>
                            Discover inner peace and tranquility through our yoga practice.
                        </p>
                    </div>
                    <div className="row">
                        <div className="col-md-6 contact-col">
                            <div className="contact-form">
                                <div id="success"></div>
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
                        <div className="col-md-6 contact-col">
                            <div className="contact-map">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d12623.52751148822!2d-122.47260557388145!3d37.72245039905841!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1s220%2C+San+Francisco%2C+California%2C+USA!5e0!3m2!1sen!2sbd!4v1555690883913!5m2!1sen!2sbd"
                                    frameBorder="0" allowFullScreen></iframe>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

        </>
    );
}

export default HomePage;






