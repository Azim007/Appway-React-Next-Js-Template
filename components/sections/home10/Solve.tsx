import Link from "next/link";
import Image from "next/image";
import Tilt from "../../elements/Tilt";
export default function Solve() {
  return (
    <section className="solve-problem">
        <div className="image-layer wow slideInRight" data-wow-delay="00ms" data-wow-duration="1500ms" style={{ backgroundImage: "url(assets/images/icons/shap-13.png)" }}></div>
        <div className="container">
            <div className="row">
                <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                    <div id="content_block_25">
                        <div className="content-box">
                            <div className="sec-title"><h2>Generate engaging content solve many problems</h2></div>
                            <h3>Analyze your marketing strategies today!</h3>
                            <div className="text">Veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non.</div>
                            <ul className="list-item clearfix">
                                <li>Excepteur sint occaecat cupidatat non proident sunt culpa qui officia deserunt mollit anim id est laborum.</li>
                                <li>Accusantium doloremque laudantium, totam rem aperiam,ipsa quae ab illo inventore veritatist quasi architecto.</li>
                            </ul>
                            <div className="btn-box"><Link href="/digital-marketing" className="theme-btn">Sign Up Now<i className="fas fa-angle-right"></i></Link></div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-6 col-md-12 col-sm-12 image-column">
                    <div id="image_block_24">
                        <div className="image-box wow slideInRight" data-wow-delay="00ms" data-wow-duration="1500ms">
                            <Tilt>
                                <figure className="image clearfix"><Image src="/assets/images/resource/illustration-16.png" alt="Image" width={795} height={789} priority /></figure>
                            </Tilt>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
