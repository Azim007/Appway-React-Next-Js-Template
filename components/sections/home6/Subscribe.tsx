import Image from "next/image";

export default function Subscribe() {
  return (
    <section className="subscribe-style-two">
        <div className="container">
            <div className="row">
                <div className="col-lg-7 col-md-12 col-sm-12 content-column">
                    <div id="content_block_18">
                        <div className="content-box">
                            <div className="sec-title"><h2>Subscribe our Newsletter</h2></div>
                            <div className="text">Lorem ipsum dolor sit amet consectetur adipiscing elit donec tempus pellentesque dui vel tristique purus justo</div>
                            <form action="/hr-management" method="post" className="subscribe-form">
                                <div className="form-group">
                                    <input type="email" name="email" placeholder="Enter Your Email" />
                                    <button type="submit" className="theme-btn-two">Subscribe Now</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
                <div className="col-lg-5 col-md-12 col-sm-12 image-column">
                    <div id="image_block_18">
                        <div className="image-box wow slideInRight" data-wow-delay="00ms" data-wow-duration="1500ms">
                            <figure className="image float-bob-y"><Image src="/assets/images/resource/subscribe-2.png" alt="Image" width={383} height={406} priority /></figure>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
