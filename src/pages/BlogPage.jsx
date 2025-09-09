import { Link } from "react-router-dom";
function BlogPage() {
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
                                        <li className="breadcrumb-item active" aria-current="page">blog</li>
                                    </ul>
                                </nav>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

          <div id="blog">
        <div className="container">

            <div className="row">
                <div className="col-md-6">
                    <div className="blog-img">
                        <img src="img/blog-6.jpg" alt="blog" />
                    </div>
                    <div className="blog-col">
                        <h3 className="blog-title"> Eka Pada Rajakapotasana or One-Legged King Pigeon Pose</h3>
                            <div className="blog-meta">
                                <p>Jun 21, 2025• 11 min read</p>
                            </div>
                            <div className="blog-info">
                            <p>
                                Yoga is not about touching your toes. It's about what you learn on the way down.</p>
                                 <p>One of the most powerful representations of balance, strength, and grace in yoga is Eka
                                Pada Koundinyasana II, also known as Flying Splits Pose. This arm balance demands more
                                than just muscular power—it requires focus, flexibility, and inner stillness. Let’s
                                explore the beauty and challenge of this dynamic posture. 
                            <Link to="/BlogDetails" className="btn"><strong>Read More</strong></Link></p></div>
                            <div className="blog-writer"><span><img src="img/blog-w-1.png" alt="writer" /></span><p><strong>Victoria Costanza</strong></p></div>
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="blog-img">
                        <img src="img/blog-4.jpg" alt="blog" />
                    </div>
                    <div className="blog-col">
                        <h3 className="blog-title"> Mastering Eka Pada Koundinyasana II – The Flying Splits Pose</h3>
                            <div className="blog-meta">
                                <p>Jun 21, 2025• 11 min read</p>
                            </div>
                            <div className="blog-info">
                            <p>
                                Yoga is not about touching your toes. It's about what you learn on the way down.</p>
                                 <p>One of the most powerful representations of balance, strength, and grace in yoga is Eka
                                Pada Koundinyasana II, also known as Flying Splits Pose. This arm balance demands more
                                than just muscular power—it requires focus, flexibility, and inner stillness. Let’s
                                explore the beauty and challenge of this dynamic posture. 
                           <Link to="/blogDetails" className="btn"><strong>Read More</strong></Link></p></div>
                            <div className="blog-writer"><span><img src="img/blog-w-2.png" alt="writer" /></span><p><strong>Emilie  Hans</strong></p></div>
                    </div>
                </div>

             

             

                
            </div>
        </div>
    </div>


        </>
    );
}

export default BlogPage;






