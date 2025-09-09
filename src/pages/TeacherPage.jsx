
import { Link } from "react-router-dom";
function TeacherPage() {
    return (
        <>
        <div className="banner">
                <picture><img src="img/about-two.jpg" alt="banner" /></picture>
                <div className="overlay-about">
                    <div className="container h-100">
                        <div className="row h-100 align-items-center">
                            <div className="col-12">
                                <nav aria-label="breadcrumb">
                                    <ul className="breadcrumb">
                                        <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                                        <li className="breadcrumb-item active" aria-current="page">teacher</li>
                                    </ul>
                                </nav>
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
                            At Healthy Yoga, we offer a wide range of online yoga sessions tailored to meet the unique needs and goals of individuals of all ages and body types. Our experienced instructors provide personalized guidance based on specific ailments and fitness objectives, ensuring each practice is safe, effective, and enjoyable. </p>
                    </div>

                    <div className="row">
                        <div className="col-sm-6 col-md-3">
                            <div className="card card-block">
                                <img alt="" className="team-img" src="img/team-1.jpg" />
                                    <div className="card-title-wrap">
                                        <span className="card-title">Lucille D. Howard</span> 
                                        <span className="card-text">Teacher</span>
                                    </div>
                               
                            </div>
                        </div>

                        <div className="col-sm-6 col-md-3">
                            <div className="card card-block">
                                <img alt="" className="team-img" src="img/team-2.jpg" />
                                    <div className="card-title-wrap">
                                        <span className="card-title">Amy C. Brown</span> 
                                        <span className="card-text">Teacher</span>
                                    </div>
                               
                            </div>
                        </div>
                        <div className="col-sm-6 col-md-3">
                            <div className="card card-block">
                                <img alt="" className="team-img" src="img/team-4.jpg" />
                                    <div className="card-title-wrap">
                                        <span className="card-title">Mattie J. Perez</span> 
                                        <span className="card-text">Teacher</span>
                                    </div>
                               
                            </div>
                        </div>
                        <div className="col-sm-6 col-md-3">
                            <div className="card card-block">
                                <img alt="" className="team-img" src="img/team-7.jpg" />
                                    <div className="card-title-wrap">
                                        <span className="card-title">Loura M. Torgerson</span> 
                                        <span className="card-text">Teacher</span>
                                    </div>
                               
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default TeacherPage;






