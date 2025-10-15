import Image from "next/image";

export default function Customer() {
  return (
    <section className="customer-management">
        <div className="container">
            <div className="sec-title center">
                <h2>A complete Customer Management<br />to power your sales</h2>
                <p>Mush bobby loo bugger all mate on your bike mate at public school<br />lemon squeezy posh, cuppa cup.!</p>
            </div>
            <div className="image-box">
                <figure className="image image-1"><Image src="/assets/images/resource/screen-1.jpg" alt="Image" width={1170} height={599} priority /></figure>
                <figure className="image image-2"><Image src="/assets/images/resource/screen-2.png" alt="Image" width={1439} height={129} priority /></figure>
            </div>
        </div>
    </section>
  );
}
