"use client";

import { useState } from "react";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

export default function Banner() {
    const [open, setOpen] = useState(false);
  return (
    <section className="banner-style-seven">
        <div className="anim-icons">
            <div className="icon icon-1"><Image src="/assets/images/icons/anim-icon-7.png" alt="Image" width={42} height={42} priority /></div>
            <div className="icon icon-2 rotate-me"><Image src="/assets/images/icons/anim-icon-8.png" alt="Image" width={76} height={40} priority /></div>
            <div className="icon icon-3 rotate-me"><Image src="/assets/images/icons/anim-icon-9.png" alt="Image" width={51} height={51} priority /></div>
            <div className="icon icon-4 rotate-me"><Image src="/assets/images/icons/anim-icon-10.png" alt="Image" width={49} height={49} priority /></div>
            <div className="icon icon-5 rotate-me"><Image src="/assets/images/icons/anim-icon-11.png" alt="Image" width={54} height={54} priority /></div>
        </div>
        <div className="image-layer" style={{ backgroundImage: "url(assets/images/icons/banner-bg-6.png)" }}></div>
        <div className="container">
            <div className="row">
                <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                    <div className="content-box">
                        <h1>A magical mail service to develop communication</h1>
                        <div className="text">Continually seize enterprise-wide web-readiness through the integrated catalysts for change.</div>
                        <div className="mail-box">
                            <form action="/email-marketing" method="post">
                                <div className="form-group">
                                    <input type="email" name="email" placeholder="Enter Your Email"/>
                                    <button type="submit">Start Today</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
                <div className="col-lg-6 col-md-12 col-sm-12 image-column">
                    <div className="image-box wow slideInRight" data-wow-delay="00ms" data-wow-duration="1500ms">
                        <figure className="image clearfix">
                            <div
                        onClick={() => setOpen(true)}
                        className="cursor-pointer"
                      ><Image src="/assets/images/resource/dashbord-22.jpg" alt="Image" width={862} height={638} priority /></div>
                        </figure>
                    </div>
                </div>
            </div>
        </div>
        <Lightbox
            open={open}
            close={() => setOpen(false)}
            slides={[{ src: "/assets/images/resource/dashbord-22.jpg" }]}
        />
    </section>
  );
}
