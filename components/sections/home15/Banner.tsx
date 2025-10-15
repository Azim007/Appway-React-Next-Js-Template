import Link from "next/link";
import Image from "next/image";
import VideoModal from "../../elements/VideoPopup";

export default function Banner() {
  return (
    <section className="banner-style-15 centred">
        <div className="anim-icons">
            <div className="icon icon-1"><Image src="/assets/images/icons/anim-icon-4.png" alt="Image" width={33} height={33} priority /></div>
            <div className="icon icon-2 rotate-me"><Image src="/assets/images/icons/anim-icon-5.png" alt="Image" width={45} height={45} priority /></div>
            <div className="icon icon-3 rotate-me"><Image src="/assets/images/icons/anim-icon-6.png" alt="Image" width={40} height={40} priority /></div>
            <div className="icon icon-4"><Image src="/assets/images/icons/anim-icon-4.png" alt="Image" width={33} height={33} priority /></div>
            <div className="icon icon-5 rotate-me"><Image src="/assets/images/icons/anim-icon-5.png" alt="Image" width={45} height={45} priority /></div>
            <div className="icon icon-6 rotate-me"><Image src="/assets/images/icons/anim-icon-6.png" alt="Image" width={40} height={40} priority /></div>
        </div>
        <div className="container">
            <div className="content-box">
                <h1>Showcasing Analytics Customers Through Digital</h1>
                <div className="text">Chap fantastic skive off chancer knees up starkers easy peasy up the kyver David, bleeding the BBC tomfoolery chimney.!</div>
                <div className="btn-box">
                    <Link href="/digital-studio" className="btn-one">Get Started</Link>
                    <span className="video-btn">Play Video<VideoModal/></span>
                </div>
            </div>
            <figure className="image-box"><Image src="/assets/images/resource/illustration-30.png" alt="Image" width={1157} height={980} priority /></figure>
        </div>
    </section>
  );
}
