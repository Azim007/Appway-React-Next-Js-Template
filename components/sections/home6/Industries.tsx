
import Link from "next/link";

export default function Industries() {
  return (
    <section className="industries-service">
        <div className="container">
            <div className="sec-title center">
                <h2>Industries We Service</h2>
                <p>Vestibulum at quam consequat, pretium enim pharetra, maximus urna. Vivamus<br />nec tortor vulputate, viverra libero maximus, fringilla urna.</p>
            </div>
            <div className="inner-content">
                <div className="row">
                    <div className="col-lg-3 col-md-6 col-sm-12 column">
                        <ul className="list-item clearfix">
                            <li><Link href="/hr-management">Construction<i className="fas fa-angle-double-right"></i></Link></li>
                            <li><Link href="/hr-management">Administration<i className="fas fa-angle-double-right"></i></Link></li>
                            <li><Link href="/hr-management">HR advisor<i className="fas fa-angle-double-right"></i></Link></li>
                            <li><Link href="/hr-management">HR officer<i className="fas fa-angle-double-right"></i></Link></li>
                        </ul>
                    </div>
                    <div className="col-lg-3 col-md-6 col-sm-12 column">
                        <ul className="list-item clearfix">
                            <li><Link href="/hr-management">Digital & Creative<i className="fas fa-angle-double-right"></i></Link></li>
                            <li><Link href="/hr-management">Office support<i className="fas fa-angle-double-right"></i></Link></li>
                            <li><Link href="/hr-management">Talent management<i className="fas fa-angle-double-right"></i></Link></li>
                            <li><Link href="/hr-management">HR recruiters<i className="fas fa-angle-double-right"></i></Link></li>
                        </ul>
                    </div>
                    <div className="col-lg-3 col-md-6 col-sm-12 column">
                        <ul className="list-item clearfix">
                            <li><Link href="/hr-management">Healtcare & Medical<i className="fas fa-angle-double-right"></i></Link></li>
                            <li><Link href="/hr-management">Architecture & Design<i className="fas fa-angle-double-right"></i></Link></li>
                            <li><Link href="/hr-management">Industrial relations<i className="fas fa-angle-double-right"></i></Link></li>
                            <li><Link href="/hr-management">HR consultant<i className="fas fa-angle-double-right"></i></Link></li>
                        </ul>
                    </div>
                    <div className="col-lg-3 col-md-6 col-sm-12 column">
                        <ul className="list-item clearfix">
                            <li><Link href="/hr-management">Engineering<i className="fas fa-angle-double-right"></i></Link></li>
                            <li><Link href="/hr-management">Banking & Finance<i className="fas fa-angle-double-right"></i></Link></li>
                            <li><Link href="/hr-management">Banking & Finance<i className="fas fa-angle-double-right"></i></Link></li>
                            <li><Link href="/hr-management">Banking & Finance<i className="fas fa-angle-double-right"></i></Link></li>
                        </ul>
                    </div>
                </div>
                <div className="btn-box centred"><Link href="/hr-management">View All Now</Link></div>
            </div>
        </div>
    </section>
  );
}
