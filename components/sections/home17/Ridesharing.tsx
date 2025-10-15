import Link from "next/link";
import Image from "next/image";

export default function Ridesharing() {

  return (
    <section className="ridesharing-section">
        <div className="container">
            <div className="sec-title center">
                <h2>Beyond Ridesharing</h2>
                <p>Certain requirements and features vary by country,<br />region, and city.!</p>
            </div>
            <div className="row">
                <div className="col-lg-4 col-md-6 col-sm-12 single-column">
                    <div className="single-item wow flipInY" data-wow-delay="00ms" data-wow-duration="1500ms">
                        <div className="inner-box">
                            <figure className="image-box"><Image src="/assets/images/resource/rideshar-1.png" alt="Image" width={185} height={153} priority /></figure>
                            <h3><Link href="/ride-sharing">Delivery</Link></h3>
                            <div className="text">Documents, accessories, packages and even gifts! Deliver them all within your city, in a jiffy!</div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6 col-sm-12 single-column">
                    <div className="single-item wow flipInY" data-wow-delay="300ms" data-wow-duration="1500ms">
                        <div className="inner-box">
                            <figure className="image-box"><Image src="/assets/images/resource/rideshar-2.png" alt="Image" width={161} height={151} priority /></figure>
                            <h3><Link href="/ride-sharing">Bike Share</Link></h3>
                            <div className="text">All the Riders have been verified by us. Not random people with bikes that we don&apos;t know.</div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6 col-sm-12 single-column">
                    <div className="single-item wow flipInY" data-wow-delay="600ms" data-wow-duration="1500ms">
                        <div className="inner-box">
                            <figure className="image-box"><Image src="/assets/images/resource/rideshar-3.png" alt="Image" width={184} height={145} priority /></figure>
                            <h3><Link href="/ride-sharing">Food</Link></h3>
                            <div className="text">Order food from your favorite Place near you with the convenience of Godrive.</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
