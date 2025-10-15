
import Image from "next/image";
import Tilt from "../../elements/Tilt";


export default function About() {

  return (
    <section className="our-history">
        <div className="container">
            <div className="row">
                <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                    <div id="content_block_53">
                        <div className="content-box wow fadeInLeft" data-wow-delay="00ms" data-wow-duration="1500ms">
                            <div className="sec-title"><h2>Our History</h2></div>
                            <div className="text">
                                <p>Over the years we have grown in all aspects — and continue to every day — but our goals have remained the same. Have fun while working with the best technology at hand. Design and create the finest product we can. Compete with the top in the industry. Learn from the best.</p>
                                <p>Focus on the essential. Cultivate openness and respect in all communication. Be friends with one another. Learn constantly. Share what we know.</p>
                            </div>
                            <h5>M. Ronica, CEO Colin.</h5>
                            <figure className="signatur"><Image src="/assets/images/icons/signatur.png" alt="Image" width={171} height={86} priority /></figure>
                        </div>
                    </div>
                </div>
                <div className="col-lg-6 col-md-12 col-sm-12 image-column">
                    <div id="image_block_47">
                        <Tilt className="image-box">
                            <figure className="image wow slideInRight" data-wow-delay="00ms" data-wow-duration="1500ms"><Image src="/assets/images/resource/illustration-41.png" alt="Image" width={663} height={428} priority /></figure>
                        </Tilt>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
