import Link from "next/link";
import Image from "next/image";

export default function Donate() {

  return (
    <section className="donate-section">
        <div className="pattern-box">
            <div className="pattern-1"><Image src="/assets/images/icons/shap-28.png" alt="Image" width={110} height={190} priority /></div>
            <div className="pattern-2"><Image src="/assets/images/icons/shap-29.png" alt="Image" width={257} height={375} priority /></div>
        </div>
        <div className="container">
            <div className="row">
                <div className="col-lg-6 col-md-12 col-sm-12 image-column">
                    <div id="image_block_46">
                        <figure className="image-box wow slideInLeft" data-wow-delay="00ms" data-wow-duration="1500ms"><Image src="/assets/images/resource/illustration-40.png" alt="Image" width={567} height={742} priority /></figure>
                    </div>
                </div>
                <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                    <div id="content_block_51">
                        <div className="content-box">
                            <div className="upper-box">
                                <h2>Would You like to Help people Across the Globe?</h2>
                                <div className="text">Data from January 1 through November 30, 2019</div>
                                <div className="btn-box">
                                    <Link href="/home-charity" className="btn-one">Funding Progress</Link>
                                    <Link href="/home-charity" className="btn-two">Join Us</Link>
                                </div>
                            </div>
                            <div className="donation-box wow fadeInUp" data-wow-delay="300ms" data-wow-duration="1500ms">
                                <div className="select-box">
                                    <div className="text">$ USD</div>
                                    <select className="selectmenu">
                                        <option>100.00</option>
                                        <option>200.00</option>
                                        <option>300.00</option>
                                        <option>400.00</option>
                                    </select>
                                </div>
                                <div className="btn-box">
                                    <Link href="/home-charity">One Time Donation Given</Link>
                                    <Link href="/home-charity">Every Month Donation Given</Link>
                                    <button className="donate-box-btn">Donate Now</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
