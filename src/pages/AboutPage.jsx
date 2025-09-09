import { Link } from "react-router-dom";
function AboutPage() {
    return (
        <>
            <div id="about-us">
                <picture><img src="img/about.jpg" /></picture>
                <div className="overlay-about">
                    <div className="container h-100">
                        <div className="row h-100 align-items-center">
                            <div className="col-12">
                                <nav aria-label="breadcrumb">
                                    <ul className="breadcrumb">
                                        <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                                        <li className="breadcrumb-item active" aria-current="page">about us</li>
                                    </ul>
                                </nav>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            <div id="about">
                <div className="container">
                    <div className="section-header">
                        <h2 className="heading-02">yoga enhances your life</h2>
                        <p className="info">
                            Find peace and balance within yourself through beautiful and relaxing yoga moves.
                        </p>
                        <p className="info">
                            classNamees are specially guided by professional trainers.
                        </p>
                    </div>
                    <div className="row">
                        <div className="col-md-4 about-col-1">
                            <div className="about-title">
                                <h1>Welcome to Healthy Yoga</h1>
                                <Link to="/ContactPage" className="btn" >Get Admission</Link>
                            </div>
                        </div>
                        <div className="col-md-8 about-col-2">
                            <div className="row">
                                <div className="col-12">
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
                                        We understand that life can be busy, which is why our class schedule is designed with
                                        flexibility in mind. Choose from morning, afternoon, or evening sessions, both in-studio
                                        and online. With easy booking and calendar integration, you’ll never miss your favorite
                                        class again.
                                    </p>
                                    <Link to="/ClassPage" className="btn" >Join class</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>


        </>
    );
}

export default AboutPage;






