import Link from "next/link";
import ModalVideo from "../../../components/elements/VideoPopup";

export default function Video() {
  return (
    <section className="video-section">
        <div className="bg-column" style={{ backgroundImage: "url(assets/images/background/video-bg.jpg)" }}></div>
        <div className="container">
            <div className="row">
                <div className="col-lg-6 col-md-12 col-sm-12 video-column">
                    <div className="video-inner">
                        <ModalVideo />
                    </div>
                </div>
                <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                    <div id="content_block_04">
                        <div className="content-box">
                            <div className="sec-title"><h2>Video Demo App</h2></div>
                            <div className="text">Retarget past customers with second-chance offers and reach new audiences with geo-targeted campaigns during peak dining times using Forks’ push notifications.</div>
                            <div className="btn-box"><Link href="/" className="theme-btn-two">Play Video Now</Link></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
