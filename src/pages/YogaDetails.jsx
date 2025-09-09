import { useParams, Link, useNavigate } from "react-router-dom";
import { useContext, useRef } from "react";
import classesData from "./data/classesData.json";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";

function YogaDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user, bookClass } = useContext(AuthContext);

    // Find the selected class
    const videoRef = useRef(null);
    const yogaClass = classesData.find((cls) => cls.id === parseInt(id));
 
    if (!yogaClass) {
        return <h2>Class not found</h2>;
    }

    const isLoggedIn = !!user;
    const isBooked = isLoggedIn && user.bookedClasses?.includes(yogaClass.id);

    // Handle video/play click
    const handleJoinClass = () => {
        if (!isLoggedIn) {
            navigate("/LoginPage", { state: { redirectClassId: id } });
        } else {
        bookClass(yogaClass.id);
            //alert("Class booked successfully!");
            toast.success("Class booked successfully!");
        }
    };

    return (
        <>
            {/* Banner */}
            <div className="banner">
                <picture>
                    <img src={yogaClass.banner} alt="banner" />
                </picture>
                <div className="overlay-about">
                    <div className="container h-100">
                        <div className="row h-100 align-items-center">
                            <div className="col-12">
                                <nav aria-label="breadcrumb">
                                    <ul className="breadcrumb">
                                        <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                                        <li className="breadcrumb-item active" aria-current="page">
                                            {yogaClass.title}
                                        </li>
                                    </ul>
                                </nav>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div id="mn-yoga">
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <div className="yoga-grid">
                                <div className="left-img" style={{ position: "relative" }}>                  {/* If booked → show video, else show poster image */}
                                    {isBooked ? (
                                        <video
                                        ref={videoRef}
                                        controls
                                        width="100%"
                                        >
                                        <source src={yogaClass.video} type="video/mp4" />
                                        Your browser does not support the video tag.
                                        </video>
                                    ) : (
                                        <img src={yogaClass.img} alt={yogaClass.title} width="100%" />
                                    )}

                                    {/* Play icon overlay */}
                                    {/* <div onClick={handleVideoClick}
                                        style={{
                                            position: "absolute",
                                            top: "50%",
                                            left: "50%",
                                            transform: "translate(-50%, -50%)",
                                            cursor: "pointer",
                                            background: "rgba(0, 0, 0, 0)",
                                            padding: "15px"
                                        }}
                                    >
                                        <img src="/img/play-button.png"
                                            alt="Play"
                                            style={{ width: "50px", height: "50px" }}
                                        />
                                    </div> */}

                                    <div className="price-tag">
                                        <span className="day-y">{yogaClass.days}</span>
                                        <span className="day-t">{yogaClass.time}</span>
                                    </div>
                                </div>

                                {/* Class Info */}
                                <div className="class-des-info">
                                    <h2>{yogaClass.title}</h2>
                                    <p className="sep-yoga">{yogaClass.description}</p>
                                    <div className="session-time">
                                        <h3>Session Time:</h3>
                                        <p className="time">{yogaClass.time} ({yogaClass.days})</p>
                                    </div>
                                    <ul className="yoga-info-ul">
                                        <li>
                                            <h3>Asanas for Weight Loss</h3>
                                        </li>
                                        {yogaClass.asanas.map((asana, index) => (
                                            <li key={index}>✅ {asana}</li>
                                        ))}
                                    </ul>
                                    <h3>Price</h3>
                                    <p className="time">${yogaClass.price} Monthly</p>
                                    {!isBooked && (
                                        // <Link to="/LoginPage" className="btn join-class">Join Classes</Link>
                                        <button onClick={handleJoinClass} className="btn join-class">
                                            Join Class
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default YogaDetails;
