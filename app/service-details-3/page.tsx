import Link from "next/link";
import Image from "next/image";
import Layout from "@/components/layout/Layout";
import Clients from "@/components/sections/innerpage/Clients";

export default function Service_Details_Three() {
  return (
    <Layout headerStyle={17} footerStyle={10} breadcrumbTitle="Digital Marketing">
    <section className="service-details">
        <div className="container">
            <div className="row">
                <div className="col-lg-4 col-md-12 col-sm-12 sidebar-side">
                    <div className="service-sidebar">
                        <div className="sidebar">
                            <h3>Services</h3>
                            <div className="text">Excepteur sint occaecat cupidatat pro ident sunt culpa officia desernt mollit</div>
                            <ul className="list">
                                <li><Link href="/service">All Services</Link></li>
                                <li><Link href="/service-details">Web Develpment</Link></li>
                                <li><Link href="/service-details-2">Graphic Designing</Link></li>
                                <li className="active"><Link href="/service-details-3">Digital Marketing</Link></li>
                                <li><Link href="/service-details-4">Customer Support</Link></li>
                                <li><Link href="/service-details-5">SEO Optimization</Link></li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="col-lg-8 col-md-12 col-sm-12 content-side">
                    <div className="service-details-content">
                        <div className="inner-box">
                            <div className="top-content">
                                <div className="sec-title">
                                    <h2>Digital Marketing</h2>
                                </div>
                                <div className="text">
                                    <p>Quis ipsum suspen disse ultrices gravida. here are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form.Lorem ipsum dolor sit amet, consectetur adipiscied do eiusmod tempor incidid labore et dolore magna aliqua. Quis ipsum suspen disse ultrices gravida. here are many variations of passages of them Lorem Ipsum available, but the majority have suffered alteration in some form. Lorem ipsum dolor sit amet felis etiam euismod vestibulum majority have suffered alteration in some form vivamus.</p>
                                </div>
                                <figure className="image-box"><Image src="/assets/images/resource/service-details-1.jpg" alt="Image" width={770} height={350} priority /></figure>
                                <h3>Use of HTML & CSS</h3>
                                <div className="text">
                                    <p>Lorem ipsum dolor sit amet, consectetur adipiscied do eiusmod tempor incidid labore et dolore magna aliqua. Quis ipsum suspen disse ultrices gravida. here are many variations of passages of them Lorem Ipsum available, but the majority have suffered alteration in some form. Lorem ipsum dolor sit amet, consectetur adipiscied do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                                </div>
                            </div>
                            <div className="two-column">
                                <div className="row">
                                    <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                                        <div className="content-box">
                                            <h3>Convert HTML to WordPress</h3>
                                            <div className="text">Lorem ipsum dolor sit amet, consectetur adipiscied do eiusmod tempor incidid labore et dolore magna aliqua. Quis ipsum suspen disse ultrices gravida. here are many variations of passages of them Lorem Ipsum available, but the majority have suffered alteration in some form. Lorem ipsum dolor sit amet, consectetur adipiscied do eiusmod tempor incididunt ut labore magna aliqua.</div>
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-md-12 col-sm-12 image-column">
                                        <figure className="image-box wow fadeInRight" data-wow-delay="300ms" data-wow-duration="1500ms"><Image src="/assets/images/resource/service-details-2.jpg" alt="Image" width={370} height={300} priority /></figure>
                                    </div>
                                </div>
                            </div>
                            <div className="bottom-content">
                                <h3>Handover & Support</h3>
                                <div className="text">
                                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspe ndisse ultrices gravida. Risus commodo viverra maecenasccumsanamet, consectetur adipiscing elit, sed do eiusmod tempor incid idunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices Letraset sheets containing gravida.</p>
                                </div>
                                <ul className="list-item">
                                    <li>Various Analysis Options</li>
                                    <li>Page Load Details (time, size, number of requests)</li>
                                    <li>Waterfall, Video and Report History</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    <Clients />
    </Layout>
  );
}
