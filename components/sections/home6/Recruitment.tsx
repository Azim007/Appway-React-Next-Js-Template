
import Link from "next/link";

export default function Recruitment() {
  return (
    <section className="recruitment-section centred">
        <div className="container">
            <div className="sec-title center">
                <h2>More Than Just for you<br />Recruitment</h2>
            </div>
            <div className="row">
                <div className="col-lg-4 col-md-6 col-sm-12 single-column">
                    <div className="single-item wow fadeInLeft" data-wow-delay="00ms" data-wow-duration="1500ms">
                        <div className="inner-box">
                            <div className="icon-box"><i className="flaticon-partner"></i></div>
                            <h3><Link href="/hr-management">Employees management</Link></h3>
                            <div className="text">Vivamus at odio quis turpis pulvinar felis. Fusce convallis erat id spendisse faucibit amet malesuada odio convallis.</div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6 col-sm-12 single-column">
                    <div className="single-item wow fadeInUp" data-wow-delay="300ms" data-wow-duration="1500ms">
                        <div className="inner-box">
                            <div className="icon-box"><i className="flaticon-intersect-1"></i></div>
                            <h3><Link href="/hr-management">Payroll integrations</Link></h3>
                            <div className="text">Pellentesque at libero sed tellus fringilla volutpat. Nullam vulputate velit id augue commodo scelerisque.</div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6 col-sm-12 single-column">
                    <div className="single-item wow fadeInRight" data-wow-delay="00ms" data-wow-duration="1500ms">
                        <div className="inner-box">
                            <div className="icon-box"><i className="flaticon-hiring"></i></div>
                            <h3><Link href="/hr-management">Employees reports</Link></h3>
                            <div className="text">Aliquam sit amet lorem eget massa vene natis faucibus at pretium lacu bitur sed dolor quis eros lacinia fringilla.</div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="btn-box"><Link href="hr-management">Start Today</Link></div>
        </div>
    </section>
  );
}
