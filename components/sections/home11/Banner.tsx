import Link from "next/link";
import Image from "next/image";
import ModalVideo from "../../../components/elements/VideoPopup";

export default function Banner() {
  return (
    <section className="banner-style-11 centred">
        <div className="vector-image">
            <figure className="image image-1 float-bob-y"><Image src="/assets/images/icons/vactor-7.png" alt="Image" width={499} height={582} priority /></figure>
            <figure className="image image-2 float-bob-y"><Image src="/assets/images/icons/vactor-8.png" alt="Image" width={434} height={561} priority /></figure>
        </div>
        <div className="image-layer" style={{ backgroundImage: "url(assets/images/icons/banner-bg-10.png)" }}></div>
        <div className="container">
            <div className="content-box">
                <h1>BetterCloud secures user interactions across your digital workplace</h1>
                <div className="text">SaaS Management and Security that is customized to your business</div>
                <div className="btn-box">
                    <Link href="/cloud-saas" className="btn-one">Try Now Free</Link>
                    <Link href="/cloud-saas" className="video-btn">
                    <ModalVideo />
                    Watch Video</Link>
                </div>
            </div>
        </div>
    </section>
  );
}
