
import Link from "next/link";

export default function Innovative() {
  return (
    <section className="innovative-idea">
        <div className="container">
            <div className="sec-title center">
                <h2>Innovative Ideas for Apps</h2>
                <p>We Are An Appway Commit to productivity<br />with Freedom scheduling</p>
            </div>
            <div className="row">
                <div className="col-lg-6 col-md-12 col-sm-12 single-column">
                    <div className="single-item">
                        <div className="inner-box">
                            <div className="icon-box wow zoomIn animated" data-wow-delay="00ms" data-wow-duration="1500ms">
                                <div className="bg-layer" style={{ backgroundImage: "url(/assets/images/icons/icon-bg-1.png)" }}></div>
                                <i className="flaticon-think"></i>
                            </div>
                            <h3><Link href="/app-showcase">Connect ideas</Link></h3>
                            <div className="text">Consider this app a platform for connecting people from everywhere based on their preferences.</div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-6 col-md-12 col-sm-12 single-column">
                    <div className="single-item">
                        <div className="inner-box">
                            <div className="icon-box wow zoomIn animated" data-wow-delay="300ms" data-wow-duration="1500ms">
                                <div className="bg-layer" style={{ backgroundImage: "url(/assets/images/icons/icon-bg-2.png)" }}></div>
                                <i className="flaticon-stopwatch"></i>
                            </div>
                            <h3><Link href="/app-showcase">Make schedules</Link></h3>
                            <div className="text">An app that is designed for making plans, writing notes, record ideas and remind of your schedules.</div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-6 col-md-12 col-sm-12 single-column">
                    <div className="single-item">
                        <div className="inner-box">
                            <div className="icon-box wow zoomIn animated" data-wow-delay="600ms" data-wow-duration="1500ms">
                                <div className="bg-layer" style={{ backgroundImage: "url(/assets/images/icons/icon-bg-3.png)" }}></div>
                                <i className="flaticon-approve-invoice"></i>
                            </div>
                            <h3><Link href="/app-showcase">Manage time</Link></h3>
                            <div className="text">Controlling your daily tasks, assign and discuss on projects, checking deadlines and set time to relax.</div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-6 col-md-12 col-sm-12 single-column">
                    <div className="single-item">
                        <div className="inner-box">
                            <div className="icon-box wow zoomIn animated" data-wow-delay="900ms" data-wow-duration="1500ms">
                                <div className="bg-layer" style={{ backgroundImage: "url(/assets/images/icons/icon-bg-4.png)" }}></div>
                                <i className="flaticon-cogwheels"></i>
                            </div>
                            <h3><Link href="/app-showcase">Working mobile</Link></h3>
                            <div className="text">It&apos;s easy to switch between different devices while keeping your data safe with secure login.</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
