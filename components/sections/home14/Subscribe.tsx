
export default function Subscribe() {
  return (
    <section className="subscribe-style-three">
        <div className="pattern-bg wow slideInUp" data-wow-delay="00ms" data-wow-duration="1500ms" style={{ backgroundImage: "url(assets/images/icons/map-shap-4.png)" }}></div>
        <div className="container">
            <div className="row">
                <div className="col-lg-10 col-md-12 col-sm-12 offset-lg-1 inner-column">
                    <div className="inner-box">
                        <div className="sec-title center">
                            <h2>Newsletter<br />Personalized for You</h2>
                        </div>
                        <div className="text">Instant Sign Up. Cancel Anytime. No Credit Card Required</div>
                        <form action="/project-management" method="post" className="subscribe-form">
                            <div className="form-group">
                                <input type="email" name="email" placeholder="Type Your Email....." required />
                                <button type="submit">Submit Now</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
