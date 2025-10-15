import Link from "next/link";

export default function Application() {
  return (
    <section className="application-setup">
        <div className="container">
            <div className="sec-title center">
                <h2>Our Application Setup</h2>
                <p>Bender cobblers chap grub sloshed up the duff I fantastic<br />owt to do with me at public school.!</p>
            </div>
            <div className="row">
                <div className="col-lg-4 col-md-6 col-sm-12 single-column">
                    <div className="single-item wow flipInY" data-wow-delay="00ms" data-wow-duration="1500ms">
                        <div className="count-box">01</div>
                        <div className="inner-box">
                            <h3><Link href="/app-showcase">Creative Solutions And Analysis</Link></h3>
                            <div className="text">Learn how the predictive airfare app Hopper scaled their Facebook marketing without growing their headcount.</div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6 col-sm-12 single-column">
                    <div className="single-item wow flipInY" data-wow-delay="300ms" data-wow-duration="1500ms">
                        <div className="count-box">02</div>
                        <div className="inner-box">
                            <h3><Link href="/app-showcase">Enterprise Digital Platform Software</Link></h3>
                            <div className="text">Interoute&apos;s Enterprise Digital Platform is the infrastructure foundation for digital transformation.</div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6 col-sm-12 single-column">
                    <div className="single-item wow flipInY" data-wow-delay="00ms" data-wow-duration="1500ms">
                        <div className="count-box">03</div>
                        <div className="inner-box">
                            <h3><Link href="/app-showcase">We Build Beautiful Beautiful Execute</Link></h3>
                            <div className="text">Learn how the predictive airfare app Hopper scaled their Facebook marketing without growing their headcount.</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
