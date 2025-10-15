
import Image from "next/image";
import Link from "next/link";
export default function Control() {

  return (
    <section className="take-control" style={{ backgroundImage: "url(assets/images/background/control-bg.png)" }}>
        <div className="container">
            <div className="sec-title center"><h2>Take control of your<br />credit & identity</h2></div>
            <div className="row">
                <div className="col-lg-6 col-md-12 col-sm-12 single-column">
                    <div className="single-item">
                        <div className="inner-box">
                            <figure className="image-box wow slideInLeft" data-wow-delay="00ms" data-wow-duration="1500ms"><Image src="/assets/images/resource/control-1.png" alt="Image" width={230} height={245} priority /></figure>
                            <h3><Link href="/crypto">Crypto market</Link></h3>
                            <div className="text">Lorem ipsum dolor sit amet consectetur adipisicing elit sed do eiusmod tempor incididunt ut labore et dolore</div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-6 col-md-12 col-sm-12 single-column">
                    <div className="single-item">
                        <div className="inner-box">
                            <figure className="image-box wow slideInRight" data-wow-delay="00ms" data-wow-duration="1500ms"><Image src="/assets/images/resource/control-2.png" alt="Image" width={230} height={245} priority /></figure>
                            <h3><Link href="/crypto">Bitcoin source</Link></h3>
                            <div className="text">Lorem ipsum dolor sit amet consectetur adipisicing elit sed do eiusmod tempor incididunt ut labore et dolore</div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-6 col-md-12 col-sm-12 single-column">
                    <div className="single-item">
                        <div className="inner-box">
                            <figure className="image-box wow slideInLeft" data-wow-delay="00ms" data-wow-duration="1500ms"><Image src="/assets/images/resource/control-3.png" alt="Image" width={230} height={245} priority /></figure>
                            <h3><Link href="/crypto">Cryptocurrencies</Link></h3>
                            <div className="text">Lorem ipsum dolor sit amet consectetur adipisicing elit sed do eiusmod tempor incididunt ut labore et dolore</div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-6 col-md-12 col-sm-12 single-column">
                    <div className="single-item">
                        <div className="inner-box">
                            <figure className="image-box wow slideInRight" data-wow-delay="00ms" data-wow-duration="1500ms"><Image src="/assets/images/resource/control-4.png" alt="Image" width={230} height={245} priority /></figure>
                            <h3><Link href="/crypto">Market charts</Link></h3>
                            <div className="text">Lorem ipsum dolor sit amet consectetur adipisicing elit sed do eiusmod tempor incididunt ut labore et dolore</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
