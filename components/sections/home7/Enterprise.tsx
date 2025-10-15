
import Image from "next/image";

export default function Enterprise() {
  return (
    <section className="enterprise-section">
        <div className="container">
            <div className="sec-title center">
                <h2>Your Enterprise Carrier<br />in the Cloud</h2>
                <p>Mush bobby loo bugger all mate on your bike mate at public school<br />lemon squeezy posh, cuppa cup.!</p>
            </div>
            <div className="row">
                <div className="col-lg-6 col-md-6 col-sm-12 single-column">
                    <div className="single-item wow fadeInLeft" data-wow-delay="00ms" data-wow-duration="1500ms">
                        <div className="inner-box">
                            <figure className="image-box wow slideInLeft" data-wow-delay="00ms" data-wow-duration="1500ms"><Image src="/assets/images/resource/enterprise-1.png" alt="Image" width={247} height={212} priority /></figure>
                            <h3>Mail Metrics Receive</h3>
                            <div className="text">Brolly off his nut A bit of how&apos;s your father chancer in my flat chinwag bog skive. </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-6 col-md-6 col-sm-12 single-column">
                    <div className="single-item wow fadeInRight" data-wow-delay="00ms" data-wow-duration="1500ms">
                        <div className="inner-box">
                            <figure className="image-box wow slideInRight" data-wow-delay="00ms" data-wow-duration="1500ms"><Image src="/assets/images/resource/enterprise-2.png" alt="Image" width={256} height={201} priority /></figure>
                            <h3>Mail Metrics Archive</h3>
                            <div className="text">Brolly off his nut A bit of how&apos;s your father chancer in my flat chinwag bog skive. </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-6 col-md-6 col-sm-12 single-column">
                    <div className="single-item wow fadeInLeft" data-wow-delay="300ms" data-wow-duration="1500ms">
                        <div className="inner-box">
                            <figure className="image-box wow slideInRight" data-wow-delay="00ms" data-wow-duration="1500ms"><Image src="/assets/images/resource/enterprise-3.png" alt="Image" width={276} height={206} priority /></figure>
                            <h3>Mail Metrics Insights</h3>
                            <div className="text">Brolly off his nut A bit of how&apos;s your father chancer in my flat chinwag bog skive. </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-6 col-md-6 col-sm-12 single-column">
                    <div className="single-item wow fadeInRight" data-wow-delay="300ms" data-wow-duration="1500ms">
                        <div className="inner-box">
                            <figure className="image-box wow slideInLeft" data-wow-delay="00ms" data-wow-duration="1500ms"><Image src="/assets/images/resource/enterprise-4.png" alt="Image" width={268} height={206} priority /></figure>
                            <h3>Mail Metrics Send</h3>
                            <div className="text">Brolly off his nut A bit of how&apos;s your father chancer in my flat chinwag bog skive. </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
