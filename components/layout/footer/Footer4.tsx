
import Image from "next/image";
import Link from "next/link"

export default function Footer4() {
    return (
        <>
        
            <footer className="main-footer style-four">
                <div className="pattern-bg" style={{ backgroundImage: "url(assets/images/icons/pattern-8.png)" }}></div>
                <div className="container">
                    <div className="footer-top">
                        <div className="widget-section">
                            <div className="row">
                                <div className="col-lg-4 col-md-6 col-sm-12 footer-column">
                                    <div className="about-widget footer-widget">
                                        <figure className="footer-logo"><Link href="/"><Image src="/assets/images/footer-logo.png" alt="Logo Image" width={204} height={51} priority /></Link></figure>
                                        <div className="text">Lorem ipsum dolor sit consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim lorem sed do eiusmod.</div>
                                        <ul className="social-links">
                                            <li><h6>Follow Us :</h6></li>
                                            <li><Link href="/"><i className="fab fa-facebook-f"></i></Link></li>
                                            <li><Link href="/"><i className="fab fa-twitter"></i></Link></li>
                                            <li><Link href="/"><i className="fab fa-skype"></i></Link></li>
                                            <li><Link href="/"><i className="fab fa-linkedin-in"></i></Link></li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="col-lg-3 col-md-6 col-sm-12 footer-column">
                                    <div className="links-widget footer-widget">
                                        <h4 className="widget-title">Support</h4>
                                        <div className="widget-content">
                                            <ul className="list clearfix">
                                                <li><Link href="/">Contact Us</Link></li>
                                                <li><Link href="/">Submit a Ticket</Link></li>
                                                <li><Link href="/">Visit Knowledge Base</Link></li>
                                                <li><Link href="/">Support System</Link></li>
                                                <li><Link href="/">Refund Policy</Link></li>
                                                <li><Link href="/">Professional Services</Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-2 col-md-6 col-sm-12 footer-column">
                                    <div className="links-widget footer-widget">
                                        <h4 className="widget-title">Links</h4>
                                        <div className="widget-content">
                                            <ul className="list clearfix">
                                                <li><Link href="/">Home</Link></li>
                                                <li><Link href="/">Services</Link></li>
                                                <li><Link href="/">Price Plan</Link></li>
                                                <li><Link href="/">Testimonials</Link></li>
                                                <li><Link href="/">News</Link></li>
                                                <li><Link href="/">Contact</Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-3 col-md-6 col-sm-12 footer-column">
                                    <div className="contact-widget footer-widget">
                                        <h4 className="widget-title">Contact Info</h4>
                                        <div className="widget-content">
                                            <ul className="list clearfix">
                                                <li><i className="fas fa-map-marker-alt"></i>25 Bedford St.<br />New York City, N.Y.</li>
                                                <li>
                                                    <i className="fas fa-phone-volume"></i>
                                                    <Link href="tel:+0665184575181">(+066) 518 - 457 - 5181</Link><br />
                                                    <Link href="tel:+0665184575182">(+066) 518 - 457 - 5182</Link>
                                                </li>
                                                <li>
                                                    <i className="fas fa-envelope"></i>
                                                    <Link href="mailto:info@example.com">info@example.com</Link>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="footer-bottom">
                        <div className="copyright">&copy; {new Date().getFullYear()} <Link href="/">appway</Link>. All rights reserved</div>
                    </div>
                </div>
            </footer>

        </>
    )
}
