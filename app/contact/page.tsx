
import Image from "next/image";
import Link from "next/link";
import Layout from "@/components/layout/Layout";
import ContactForm from "@/components/elements/ContactForm";

export default function Contact_Page() {
  return (
    <Layout headerStyle={17} footerStyle={10} breadcrumbTitle="Contact Us">
        <section className="contact-section">
            <div className="container">
                <div className="row">
                    <div className="col-lg-10 col-md-12 col-sm-12 offset-lg-1 big-column">
                        <div className="info-content centred">
                            <div className="row">
                                <div className="col-lg-4 col-md-6 col-sm-12 info-column">
                                    <div className="single-info-box">
                                        <figure className="icon-box"><Image src="/assets/images/icons/info-icon-1.png" alt="Image" width={100} height={100} priority /></figure>
                                        <h2>Phone</h2>
                                        <div className="text">Start working with Landrick that can provide everything</div>
                                        <div className="phone"><Link href="tel:0665184575181">(+066) 518 - 457 - 5181</Link></div>
                                    </div>
                                </div>
                                <div className="col-lg-4 col-md-6 col-sm-12 info-column">
                                    <div className="single-info-box">
                                        <figure className="icon-box"><Image src="/assets/images/icons/info-icon-2.png" alt="Image" width={100} height={100} priority /></figure>
                                        <h2>E-mail</h2>
                                        <div className="text">Start working with Landrick that can provide everything</div>
                                        <div className="phone"><Link href="mailto:info@example.com">info@example.com</Link></div>
                                    </div>
                                </div>
                                <div className="col-lg-4 col-md-6 col-sm-12 info-column">
                                    <div className="single-info-box">
                                        <figure className="icon-box"><Image src="/assets/images/icons/info-icon-3.png" alt="Image" width={100} height={100} priority /></figure>
                                        <h2>Address</h2>
                                        <div className="text">25 Bedford St. New York City. New Yark</div>
                                        <div className="phone"><Link href="/contact">View on Google map</Link></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="image-container">
                            <figure className="image-box"><Image src="/assets/images/resource/contact-1.png" alt="Image" width={956} height={735} priority /></figure>
                        </div>
                        <div className="contact-form-area">
                            <div className="sec-title center"><h2>Contact us</h2></div>
                            <div className="form-inner">
                                <ContactForm />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        
        <section className="map-section">
            <div className="google-map-area">
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2643.6895046810805!2d-122.52642526124438!3d38.00014098339506!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085976736097a2f%3A0xbe014d20e6e22654!2sSan Rafael%2C California%2C Hoa Kỳ!5e0!3m2!1svi!2s!4v1678975266976!5m2!1svi!2s" />
            </div>
        </section>
    
    </Layout>
  );
}
