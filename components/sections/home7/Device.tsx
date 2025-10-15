import Link from "next/link";
import Image from "next/image";

export default function Device() {
  return (
    <section className="device-friendly" style={{ backgroundImage: "url(assets/images/icons/device-bg.png)" }}>
        <div className="container">
            <div className="row">
                <div className="col-lg-6 col-md-12 col-sm-12 image-column">
                    <div id="image_block_21">
                        <figure className="image-box wow slideInLeft" data-wow-delay="300ms" data-wow-duration="1500ms clearfix"><Image src="/assets/images/resource/illustration-9.png" alt="Image" width={894} height={654} priority /></figure>
                    </div>
                </div>
                <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                    <div id="content_block_20">
                        <div className="content-box">
                            <div className="icon-box">
                                <div className="icon icon-1"><Image src="/assets/images/icons/anim-icon-7.png" alt="Image" width={42} height={42} priority /></div>
                                <div className="icon icon-2 rotate-me"><Image src="/assets/images/icons/anim-icon-11.png" alt="Image" width={54} height={54} priority /></div>
                                <div className="icon icon-3 rotate-me"><Image src="/assets/images/icons/anim-icon-8.png" alt="Image" width={76} height={40} priority /></div>
                                <div className="icon icon-4 rotate-me"><Image src="/assets/images/icons/anim-icon-9.png" alt="Image" width={51} height={51} priority /></div>
                                <div className="icon icon-5 rotate-me"><Image src="/assets/images/icons/anim-icon-10.png" alt="Image" width={49} height={49} priority /></div>
                            </div>
                            <h1>Device Friendly Widget</h1>
                            <div className="text">Why I say old chap that is spiffing me old mucker, lurgy brown bread grub the BBC the full monty chancer ruddy dropped a clanger, only a quid blag mush cracking goal mufty blow.!</div>
                            <div className="btn-box"><Link href="/email-marketing">Get Started</Link></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
