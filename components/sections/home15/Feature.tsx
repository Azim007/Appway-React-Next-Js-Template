import Link from "next/link";
import Image from "next/image";
import Tilt from "../../elements/Tilt";
export default function Feature() {
  return (
    <section className="feature-style-13">
        <div className="anim-icons">
            <div className="icon icon-1"></div>
            <div className="icon icon-2"></div>
        </div>
        <div className="container">
            <div className="inner-box">
                <div className="row">
                    <div className="col-lg-5 col-md-12 col-sm-12 content-column">
                        <div id="content_block_38">
                            <div className="content-box wow fadeInLeft" data-wow-delay="00ms" data-wow-duration="1500ms">
                                <div className="sec-title">
                                    <h2>the most proficient method to soar your deals.</h2>
                                    <p>Faff about only a quid blower I don&apos;t want no agro bleeding chimney pot burke tosser cras nice one boot fanny.!</p>
                                </div>
                                <div className="lower-content">
                                    <div className="single-item">
                                        <div className="icon-box"><i className="flaticon-growth"></i></div>
                                        <h3><Link href="/digital-studio">Detailing and Analysis</Link></h3>
                                        <div className="text">Naff are you taking the piss say blow off faff about wellies richard.</div>
                                    </div>
                                    <div className="single-item">
                                        <div className="icon-box"><i className="flaticon-art-and-design"></i></div>
                                        <h3><Link href="/digital-studio">Specialized SEO Audit</Link></h3>
                                        <div className="text">Naff are you taking the piss say blow off faff about wellies richard.</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-7 col-md-12 col-sm-12 image-column">
                        <div id="image_block_36">
                            <div className="image-box wow slideInRight" data-wow-delay="300ms" data-wow-duration="1500ms">
                                <div className="bg-layer" style={{ backgroundImage: "url(assets/images/icons/pattern-23.png)" }}></div>
                                <Tilt>
                                    <figure className="image clearfix"><Image src="/assets/images/resource/illustration-31.png" alt="Image" width={690} height={696} priority /></figure>
                                </Tilt>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="inner-box">
                <div className="row">
                    <div className="col-lg-7 col-md-12 col-sm-12 image-column">
                        <div id="image_block_37">
                            <div className="image-box wow slideInLeft" data-wow-delay="300ms" data-wow-duration="1500ms">
                                <div className="bg-layer" style={{ backgroundImage: "url(assets/images/icons/pattern-24.png)" }}></div>
                                <Tilt>
                                    <figure className="image clearfix"><Image src="/assets/images/resource/illustration-32.png" alt="Image" width={626} height={673} priority /></figure>
                                </Tilt>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-5 col-md-12 col-sm-12 content-column">
                        <div id="content_block_38">
                            <div className="content-box wow fadeInRight" data-wow-delay="300ms" data-wow-duration="1500ms">
                                <div className="sec-title">
                                    <h2>Let start now on Time Your Digital Marketing Business</h2>
                                    <p>Faff about only a quid blower I don&apos;t want no agro bleeding chimney pot burke tosser cras nice one boot fanny.!</p>
                                </div>
                                <div className="lower-content">
                                    <div className="single-item">
                                        <div className="icon-box"><i className="flaticon-layers"></i></div>
                                        <h3><Link href="/digital-studio">Computerized Marketing</Link></h3>
                                        <div className="text">Naff are you taking the piss say blow off faff about wellies richard.</div>
                                    </div>
                                    <div className="single-item">
                                        <div className="icon-box"><i className="flaticon-search-2"></i></div>
                                        <h3><Link href="/digital-studio">Search Engine Optimization</Link></h3>
                                        <div className="text">Naff are you taking the piss say blow off faff about wellies richard.</div>
                                    </div>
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
