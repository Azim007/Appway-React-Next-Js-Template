import Link from "next/link";
import Layout from "@/components/layout/Layout";
import Clients from "@/components/sections/innerpage/Clients";
import Subscribe from "@/components/sections/home16/Subscribe";
import Working from "@/components/sections/home12/Working";

export default function Service_Page() {

  return (
    <Layout headerStyle={17} footerStyle={10} breadcrumbTitle="Services">
    <section className="designe-process service-page">
        <div className="image-layer" style={{ backgroundImage: "url(assets/images/icons/layer-image-9.png)" }}></div>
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
                            <h4><Link href="/service">Export Presets</Link></h4>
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
                            <h4><Link href="/service">Grid and Guides</Link></h4>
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
                            <h4><Link href="/service">Pixel Precision</Link></h4>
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
                            <h4><Link href="/service">Vector Editing</Link></h4>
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
                            <h4><Link href="/service">Cloud Service</Link></h4>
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
                            <h4><Link href="/service">Iterate at Speed</Link></h4>
                            <div className="text">Bog cheeky bugger blow off only a quid grub he legged it porkies tosser young delinquent argy-bargy.</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    <Working />
    <Subscribe />
    <Clients />
    </Layout>
  );
}
