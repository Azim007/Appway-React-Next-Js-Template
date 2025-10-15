import Link from "next/link";
import Image from "next/image";

export default function Fundraising() {

  return (
    <section className="social-fundraising">
        <div className="container">
            <div className="row">
                <div className="col-lg-6 col-md-12 col-sm-12 image-column">
                    <div id="image_block_44">
                        <div className="image-box">
                            <div className="bg-layer" style={{ backgroundImage: "url(assets/images/icons/pattern-38.png)" }}></div>
                            <figure className="image wow slideInLeft" data-wow-delay="00ms" data-wow-duration="1500ms"><Image src="/assets/images/resource/illustration-38.png" alt="Image" width={605} height={586} priority /></figure>
                        </div>
                    </div>
                </div>
                <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                    <div id="content_block_49">
                        <div className="content-box">
                            <h5>ONLINE SOCIAL FUNDRAISING</h5>
                            <h2>We need your assistance to promotr humanity</h2>
                            <div className="text">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus.</div>
                            <ul className="list-item clearfix">
                                <li>Let them drink pure</li>
                                <li>Ensure them medicare</li>
                                <li>create opportunity of education</li>
                            </ul>
                            <div className="btn-box"><Link href="/home-charity" className="theme-btn">Learn More<i className="fas fa-angle-right"></i></Link></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
