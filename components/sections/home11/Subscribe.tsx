import Image from "next/image";
export default function Subscribe() {
  return (
        <section className="subscribe-section home-11">
          <div className="container">
            <div className="row">
              {/* Image Column */}
              <div className="col-lg-6 col-md-12 col-sm-12 image-column">
                <div id="image_block_05">
                  <div
                    className="image-box wow slideInLeft animated"
                    data-wow-delay="00ms"
                    data-wow-duration="1500ms"
                  >
                    <figure className="image float-bob-y">
                      <Image
                        src="/assets/images/resource/subscribe-1.png"
                        alt="Subscribe Illustration"
                        width={475}
                        height={544}
                        priority
                      />
                    </figure>
                  </div>
                </div>
              </div>
    
              {/* Content Column */}
              <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                <div id="content_block_06">
                  <div className="content-box">
                    <div className="sec-title">
                      <h2>Subscribe our Newsletter</h2>
                    </div>
                    <div className="text">
                      Lorem ipsum dolor sit amet consectetur adipiscing elit donec
                      tempus pellentesque dui vel tristique purus justo
                    </div>
    
                    {/* Subscribe Form */}
                    <form action="/" method="post" className="subscribe-form">
                      <div className="form-group">
                        <input
                          type="email"
                          name="email"
                          placeholder="Enter Your Email"
                          required
                        />
                        <button type="submit" className="theme-btn-two">
                          Subscribe Now
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
  );
}
