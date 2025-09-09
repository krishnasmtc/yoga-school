import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import classesData from "./data/classesData.json";

function ClassPage() {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleJoin = (classId) => {
        if (user) {
            // Already logged in → go directly to class details
            navigate(`/YogaDetails/${classId}`);
        } else {
            // Not logged in → store intended redirect
            localStorage.setItem("redirectClassId", classId);
            navigate("/login"); // redirect to login page
        }
    };

    return (
        <>
            {/* Banner Section */}
            <div id="class-hero">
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
                                        <li className="breadcrumb-item active" aria-current="page">Class</li>
                                    </ul>
                                </nav>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Classes Section */}
            <div id="classes" className="classes">
                <div className="container">
                    <div className="section-header">
                        <h2 className="heading-02">Our Bestselling Yoga Classes</h2>
                        <p>
                            Experience the best to become your best. Our elite team of yoga instructors
                            is dedicated to helping you achieve your wellness goals while ensuring you
                            enjoy every step of your yoga journey.
                        </p>
                    </div>
                    <div className="yoga-grid">
                        {classesData.map((cls) => (
                            <div className="single-class" key={cls.id}>
                                <div className="class-img">
                                    <img src={cls.img} alt={cls.title} />
                                </div>
                                <div className="class-des">
                                    <h4>{cls.title}</h4>
                                    <span>{cls.duration} | ${cls.price}</span>
                                    <p>{cls.description}</p>

                                    {/* View More (public) */}
                                    <Link to={`/YogaDetails/${cls.id}`} className="btn">Join Now</Link>

                                   
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}

export default ClassPage;
