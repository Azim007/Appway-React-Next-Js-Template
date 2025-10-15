
import Image from "next/image";
import Tilt from "../../elements/Tilt";

export default function Banner() {
  return (
    <section className="banner-style-14 centred">
      <div className="container">
        <div className="content-box">
          {/* Heading */}
          <h2>
            Leading Work Management Solution
            <br />
            to Simplify Planning
          </h2>

          {/* Description */}
          <div className="text">
            Cloud-based collaboration and project management software that
            scales across teams in any business.
          </div>

          {/* Form */}
          <div className="mail-box">
            <form action="/project-management" method="post">
              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  placeholder="Enter Your Email"
                  required
                />
                <button
                  type="submit">
                  Start Today
                </button>
              </div>
            </form>
          </div>

          {/* Images */}
          <div className="image-box">
            <Tilt>
                <figure className="image-1 js-tilt">
                <Image
                    src="/assets/images/resource/illustration-26.png"
                    alt="Illustration"
                    width={1200}
                    height={542}
                    priority
                />
                </figure>
            </Tilt>
            <figure className="image-2 float-bob-x">
              <Image
                src="/assets/images/icons/cloud-1.png"
                alt="Cloud 1"
                width={269}
                height={62}
              />
            </figure>
            <figure className="image-3 float-bob-x">
              <Image
                src="/assets/images/icons/cloud-2.png"
                alt="Cloud 2"
                width={118}
                height={28}
              />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
