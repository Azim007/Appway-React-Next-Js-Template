
import Link from "next/link";
import Image from "next/image";

export default function Website() {
  return (
    <section className="check-website">
      {/* Background Shapes */}
      <div className="vactor-bg">
        <div
          className="vactor-bg-1 wow slideInLeft animated"
          data-wow-delay="00ms"
          data-wow-duration="1500ms"
          style={{ backgroundImage: "url(/assets/images/icons/vactor-9.png)" }}
        ></div>
        <div
          className="vactor-bg-2 wow slideInRight animated"
          data-wow-delay="00ms"
          data-wow-duration="1500ms"
          style={{ backgroundImage: "url(/assets/images/icons/vactor-10.png)" }}
        ></div>
      </div>

      {/* Animated Icons */}
      <div className="anim-icons">
        <div className="icon icon-1">
          <Image
            src="/assets/images/icons/shap-16.png"
            alt="Shape"
            width={258}
            height={452}
          />
        </div>
      </div>

      <div className="container">
        <div className="inner-container">
          <div className="sec-title center">
            <h2>Check your Website&apos;s SEO!</h2>
          </div>

          {/* Form */}
          <form action="#" method="post" className="subscribe-form">
            <div className="form-group">
              <input
                type="text"
                name="web_url"
                placeholder="Enter URL"
                required
              />
              <button type="submit">Check</button>
            </div>
          </form>

          {/* Text */}
          <div className="text">
            please check our{" "}
            <Link href="/digital-studio">Privacy Policy</Link>
            <br />
            to find out how we manage and protect your data
          </div>
        </div>
      </div>
    </section>
  );
}
