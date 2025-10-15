import Link from "next/link";

export default function Designe() {
  return (
    <section className="designe-process">
        <div className="container">
            <div className="sec-title center"><h2>Your design process, in one place Appway with<br />useful features, an intuitive interface</h2></div>
            <div className="row">
                <div className="col-lg-4 col-md-6 col-sm-12 single-column">
                    <div className="single-item wow fadeInLeft" data-wow-delay="00ms" data-wow-duration="1500ms">
                        <div className="inner-box">
                            <div className="left-layer"></div>
                            <div className="right-layer"></div>
                            <div className="icon-box">
                                <i className="fas fa-sliders-h"></i>
                            </div>
                            <h4><Link href="/prototype-wireframing">Export Presets</Link></h4>
                            <div className="text">Bog cheeky bugger blow off only a quid grub he legged it porkies tosser young delinquent argy-bargy.</div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6 col-sm-12 single-column">
                    <div className="single-item wow fadeInUp" data-wow-delay="00ms" data-wow-duration="1500ms">
                        <div className="inner-box">
                            <div className="left-layer"></div>
                            <div className="right-layer"></div>
                            <div className="icon-box">
                                <i className="fas fa-columns"></i>
                            </div>
                            <h4><Link href="/prototype-wireframing">Grid and Guides</Link></h4>
                            <div className="text">Bog cheeky bugger blow off only a quid grub he legged it porkies tosser young delinquent argy-bargy.</div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6 col-sm-12 single-column">
                    <div className="single-item wow fadeInRight" data-wow-delay="00ms" data-wow-duration="1500ms">
                        <div className="inner-box">
                            <div className="left-layer"></div>
                            <div className="right-layer"></div>
                            <div className="icon-box">
                                <i className="fas fa-expand-arrows-alt"></i>
                            </div>
                            <h4><Link href="/prototype-wireframing">Pixel Precision</Link></h4>
                            <div className="text">Bog cheeky bugger blow off only a quid grub he legged it porkies tosser young delinquent argy-bargy.</div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6 col-sm-12 single-column">
                    <div className="single-item wow fadeInLeft" data-wow-delay="300ms" data-wow-duration="1500ms">
                        <div className="inner-box">
                            <div className="left-layer"></div>
                            <div className="right-layer"></div>
                            <div className="icon-box">
                                <i className="fas fa-edit"></i>
                            </div>
                            <h4><Link href="/prototype-wireframing">Vector Editing</Link></h4>
                            <div className="text">Bog cheeky bugger blow off only a quid grub he legged it porkies tosser young delinquent argy-bargy.</div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6 col-sm-12 single-column">
                    <div className="single-item wow fadeInUp" data-wow-delay="300ms" data-wow-duration="1500ms">
                        <div className="inner-box">
                            <div className="left-layer"></div>
                            <div className="right-layer"></div>
                            <div className="icon-box">
                                <i className="fas fa-cloud-download-alt"></i>
                            </div>
                            <h4><Link href="/prototype-wireframing">Cloud Service</Link></h4>
                            <div className="text">Bog cheeky bugger blow off only a quid grub he legged it porkies tosser young delinquent argy-bargy.</div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6 col-sm-12 single-column">
                    <div className="single-item wow fadeInRight" data-wow-delay="300ms" data-wow-duration="1500ms">
                        <div className="inner-box">
                            <div className="left-layer"></div>
                            <div className="right-layer"></div>
                            <div className="icon-box">
                                <i className="fas fa-bolt"></i>
                            </div>
                            <h4><Link href="/prototype-wireframing">Iterate at Speed</Link></h4>
                            <div className="text">Bog cheeky bugger blow off only a quid grub he legged it porkies tosser young delinquent argy-bargy.</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
