
import Image from "next/image";

export default function Award() {
  return (
    <section className="award-section">
        <div className="container">
            <div className="row">
                <div className="col-lg-10 col-md-12 col-sm-12 offset-lg-1 content-column">
                    <div className="content-box">
                        <figure className="award-image"><Image src="/assets/images/icons/award-1.png" alt="Image" width={374} height={374} priority /></figure>
                        <div className="text">Rated the Best CRM software in PCMag&apos;s</div>
                        <h1>Business Choice Awards 2019</h1>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
