"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

export default function Banner() {
    const [open, setOpen] = useState(false);
  return (
    <section className="banner-style-12">
        <div className="pattern-bg" style={{ backgroundImage: "url(assets/images/icons/shap-15.png)" }}></div>
        <div className="image-layer" style={{ backgroundImage: "url(assets/images/icons/banner-bg-11.png)" }}></div>
        <div className="container">
            <div className="row">
                <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                    <div className="content-box">
                        <h1>Shape Your Ideas. Prove Your Concept.</h1>
                        <div className="text">A streamlined web app that helps you create and collaborate in real-time on wireframes, mockups, diagrams and prototypes.</div>
                        <div className="btn-box">
                            <Link href="/prototype-wireframing" className="btn-one"><i className="fas fa-envelope"></i>Sign up with Email</Link>
                            <Link href="/prototype-wireframing" className="btn-two">Try Now Free</Link>
                        </div>
                    </div>
                </div>
                <div className="col-lg-6 col-md-12 col-sm-12 image-column">
                    <div className="image-box">
                        <div className="bg-layer" style={{ backgroundImage: "url(assets/images/icons/shap-14.png)" }}></div>
                        <figure className="image wow slideInRight" data-wow-delay="300ms" data-wow-duration="1500ms">
                            <div
                        onClick={() => setOpen(true)}
                        className="cursor-pointer"
                      ><Image src="/assets/images/resource/dashbord-1.png" alt="Image" width={732} height={516} priority /></div>
                        </figure>
                    </div>
                </div>
            </div>
        </div>
        {/* Lightbox */}
        <Lightbox
            open={open}
            close={() => setOpen(false)}
            slides={[{ src: "/assets/images/resource/dashbord-1.png" }]}
        />
    </section>
  );
}
