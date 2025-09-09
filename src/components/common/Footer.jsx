import { Link } from "react-router-dom";
function Footer() {
    return (
        <>
        <div id="footer">
        <div className="container">
            <div className="row">
                <div className="col-12">
                    <ul className="footer-content">
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/AboutPage">About</Link></li>
                        <li><Link to="/ClassPage">Classes</Link></li>
                        <li><Link to="/ContactPage">Contact</Link></li>
                    </ul>
                </div>
            </div>
        </div>
    </div>
        </>
            );
}

export default Footer;