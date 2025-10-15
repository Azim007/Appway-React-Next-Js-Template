import Link from "next/link";

export default function Work() {
  return (
    <section className="work-section">
        <div className="container">
            <div className="sec-title center">
                <h2>How Does This Work?</h2>
                <p>The full monty burke posh excuse my French Richard cheeky bobby spiffing crikey<br />Why gormless, pear shaped.!</p>
            </div>
            <div className="row">
                <div className="col-lg-4 col-md-6 col-sm-12 single-column">
                    <div className="single-item wow flipInY" data-wow-delay="00ms" data-wow-duration="1500ms">
                        <div className="inner-box">
                            <div className="pattern-bg" style={{ backgroundImage: "url(assets/images/icons/pattern-22.png)" }}></div>
                            <h3><Link href="/digital-studio">Digital Analytics</Link></h3>
                            <div className="text">Twit cras excuse my French matie boy grub it&apos;s all gone to pot off his nut butty horse play blow off pardon you hanky panky.!</div>
                            <div className="icon-box"><i className="flaticon-profit-1"></i></div>
                            <div className="link-btn"><Link href="/digital-studio"><i className="fas fa-arrow-right"></i></Link></div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6 col-sm-12 single-column">
                    <div className="single-item wow flipInY" data-wow-delay="300ms" data-wow-duration="1500ms">
                        <div className="inner-box">
                            <div className="pattern-bg" style={{ backgroundImage: "url(assets/images/icons/pattern-22.png)" }}></div>
                            <h3><Link href="/digital-studio">Digital Marketing</Link></h3>
                            <div className="text">Twit cras excuse my French matie boy grub it&apos;s all gone to pot off his nut butty horse play blow off pardon you hanky panky.!</div>
                            <div className="icon-box"><i className="flaticon-rocket-launch"></i></div>
                            <div className="link-btn"><Link href="/digital-studio"><i className="fas fa-arrow-right"></i></Link></div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6 col-sm-12 single-column">
                    <div className="single-item wow flipInY" data-wow-delay="600ms" data-wow-duration="1500ms">
                        <div className="inner-box">
                            <div className="pattern-bg" style={{ backgroundImage: "url(assets/images/icons/pattern-22.png)" }}></div>
                            <h3><Link href="/digital-studio">Email Marketing</Link></h3>
                            <div className="text">Twit cras excuse my French matie boy grub it&apos;s all gone to pot off his nut butty horse play blow off pardon you hanky panky.!</div>
                            <div className="icon-box"><i className="flaticon-mail-1"></i></div>
                            <div className="link-btn"><Link href="/digital-studio"><i className="fas fa-arrow-right"></i></Link></div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="feature-btn"><Link href="/digital-studio" className="theme-btn-two">View More Features</Link></div>
        </div>
    </section>
  );
}
