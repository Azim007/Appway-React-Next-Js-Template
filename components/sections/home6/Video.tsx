import Image from "next/image";
import VideoModal from "../../elements/VideoPopup";

export default function Video() {
  return (
    <section className="video-style-two">
        <div className="vector-image">
            <figure className="image image-1"><Image src="/assets/images/icons/vactor-3.png" alt="Image" width={229} height={186} priority /></figure>
            <figure className="image image-2"><Image src="/assets/images/icons/vactor-4.png" alt="Image" width={219} height={186} priority /></figure>
            <figure className="image image-3"><Image src="/assets/images/icons/vactor-5.png" alt="Image" width={612} height={613} priority /></figure>
            <figure className="image image-4"><Image src="/assets/images/icons/vactor-6.png" alt="Image" width={298} height={283} priority /></figure>
        </div>
        <div className="container">
            <div className="sec-title center">
                <h2>Your Enterprise Carrier in the Cloud</h2>
                <p>WShow off show off pick your nose and blow off Elizabeth grub haggle<br />dropped a clanger cracking.!</p>
            </div>
            <div className="video-inner">
                <VideoModal/>
            </div>
        </div>
    </section>
  );
}
