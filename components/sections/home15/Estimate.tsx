import Link from "next/link";

export default function Estimate() {
  return (
    <section className="free-estimate">
        <div className="image-layer" style={{ backgroundImage: "url(assets/images/icons/estimate-bg.png)" }}></div>
        <div className="container">
            <div className="row">
                <div className="col-lg-10 col-md-12 col-sm-12 offset-lg-1 inner-column">
                    <div className="inner-box clearfix">
                        <div className="text pull-left"><h2>Ready to get started?<br />It&apos;s fast, free and very easy!</h2></div>
                        <div className="btn-box pull-right"><Link href="/digital-studio" className="theme-btn-two">Get Free Estimate</Link></div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
