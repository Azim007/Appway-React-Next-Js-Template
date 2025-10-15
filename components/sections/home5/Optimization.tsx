import Image from "next/image";
import Link from "next/link";

export default function Optimization() {
  return (
    <section className="optimization-application">
        <div className="container">
            <div className="row">
                <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                    <div id="content_block_17">
                        <div className="content-box">
                            <div className="sec-title"><h2>You Can Optimization Our Application Easily</h2></div>
                            <h3>Reduce costs and optimize SaaS utilization based on data analytics and actionable insights.</h3>
                            <div className="text">
                                <p>In a world where marketing and advertising is now primarily digital, the term digital agency almost seems redundant, doesn&apos;t it?</p>
                                <p>However, with print, radio, television, and other traditional marketing techniques maintaining some relevance among modern strategic marketing campaigns.</p>
                            </div>
                            <ul className="list-item">
                                <li>Get insights only Google can give</li>
                                <li>Make your data work for you</li>
                            </ul>
                            <div className="btn-box"><Link href="/app-showcase" className="theme-btn">All Banefits<i className="fas fa-angle-right"></i></Link></div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-6 col-md-12 col-sm-12 image-column">
                    <div id="image_block_17">
                        <div className="image-box">
                            <figure className="image image-1"><Image src="/assets/images/resource/dashbord-17.jpg" alt="Image" width={369} height={799} priority /></figure>
                            <figure className="image image-2 wow slideInLeft" data-wow-delay="00ms" data-wow-duration="1500ms"><Image src="/assets/images/resource/dashbord-18.jpg" alt="Image" width={179} height={393} priority /></figure>
                            <figure className="image image-3 wow slideInUp" data-wow-delay="00ms" data-wow-duration="1500ms"><Image src="/assets/images/resource/dashbord-19.jpg" alt="Image" width={129} height={190} priority /></figure>
                            <figure className="image image-4 wow slideInRight" data-wow-delay="00ms" data-wow-duration="1500ms"><Image src="/assets/images/resource/dashbord-20.jpg" alt="Image" width={180} height={393} priority /></figure>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
