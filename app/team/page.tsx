
import Image from "next/image";
import Link from "next/link";
import Layout from "@/components/layout/Layout";
import Clients from "@/components/sections/innerpage/Clients";
export default function Team_Page() {

    return (
        <Layout headerStyle={17} footerStyle={10} breadcrumbTitle="Team 01">
            <section className="team-section team-page-1">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-4 col-md-6 col-sm-12 team-block">
                            <div className="team-block-one">
                                <div className="inner-box">
                                    <figure className="image-box"><Link href="/team"><Image src="/assets/images/resource/team-1.png" alt="Image" width={320} height={320} priority /></Link></figure>
                                    <div className="lower-content">
                                        <div className="icon-box">
                                            <div className="icon icon-1"></div>
                                            <div className="icon icon-2"></div>
                                        </div>
                                        <h2><Link href="/team">Jay Hunt</Link></h2>
                                        <span className="designation">CEO ENGINEER</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 col-sm-12 team-block">
                            <div className="team-block-one">
                                <div className="inner-box">
                                    <figure className="image-box"><Link href="/team"><Image src="/assets/images/resource/team-2.png" alt="Image" width={320} height={320} priority /></Link></figure>
                                    <div className="lower-content">
                                        <div className="icon-box">
                                            <div className="icon icon-1"></div>
                                            <div className="icon icon-2"></div>
                                        </div>
                                        <h2><Link href="/team">Iris Fox</Link></h2>
                                        <span className="designation">DEVELOPER</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 col-sm-12 team-block">
                            <div className="team-block-one">
                                <div className="inner-box">
                                    <figure className="image-box"><Link href="/team"><Image src="/assets/images/resource/team-3.png" alt="Image" width={320} height={320} priority /></Link></figure>
                                    <div className="lower-content">
                                        <div className="icon-box">
                                            <div className="icon icon-1"></div>
                                            <div className="icon icon-2"></div>
                                        </div>
                                        <h2><Link href="/team">Kate Carter</Link></h2>
                                        <span className="designation">WEB DESIGNER</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 col-sm-12 team-block">
                            <div className="team-block-one">
                                <div className="inner-box">
                                    <figure className="image-box"><Link href="/team"><Image src="/assets/images/resource/team-3.png" alt="Image" width={320} height={320} priority /></Link></figure>
                                    <div className="lower-content">
                                        <div className="icon-box">
                                            <div className="icon icon-1"></div>
                                            <div className="icon icon-2"></div>
                                        </div>
                                        <h2><Link href="/team">Kate Carter</Link></h2>
                                        <span className="designation">WEB DESIGNER</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 col-sm-12 team-block">
                            <div className="team-block-one">
                                <div className="inner-box">
                                    <figure className="image-box"><Link href="/team"><Image src="/assets/images/resource/team-2.png" alt="Image" width={320} height={320} priority /></Link></figure>
                                    <div className="lower-content">
                                        <div className="icon-box">
                                            <div className="icon icon-1"></div>
                                            <div className="icon icon-2"></div>
                                        </div>
                                        <h2><Link href="/team">Iris Fox</Link></h2>
                                        <span className="designation">DEVELOPER</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 col-sm-12 team-block">
                            <div className="team-block-one">
                                <div className="inner-box">
                                    <figure className="image-box"><Link href="/team"><Image src="/assets/images/resource/team-1.png" alt="Image" width={320} height={320} priority /></Link></figure>
                                    <div className="lower-content">
                                        <div className="icon-box">
                                            <div className="icon icon-1"></div>
                                            <div className="icon icon-2"></div>
                                        </div>
                                        <h2><Link href="/team">Jay Hunt</Link></h2>
                                        <span className="designation">CEO ENGINEER</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        <Clients/>
        </Layout>
    )
}
