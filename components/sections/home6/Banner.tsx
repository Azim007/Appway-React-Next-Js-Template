
import Image from "next/image";

export default function Banner() {
  return (
    <section className="banner-style-six">
        <div className="image-shap wow slideInLeft" data-wow-delay="00ms" data-wow-duration="1500ms" style={{ backgroundImage: "url(/assets/images/icons/shap-9.png)" }}></div>
        <div className="anim-icons">
            <div className="icon icon-1"></div>
            <div className="icon icon-2"></div>
        </div>
        <div className="image-layer" style={{ backgroundImage: "url(/assets/images/icons/banner-bg-5.png)" }}></div>
        <div className="container">
            <div className="row">
                <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                    <div className="content-box">
                        <h1>Lets hire the right people faster</h1>
                        <div className="text">Donec vitae lectus sit amet quam pellentesque volutpat ulvinar ex sit amet auctor cursus.</div>
                        <div className="mail-box">
                            <form action="/hr-management" method="post">
                                <div className="form-group">
                                    <input type="email" name="email" placeholder="Enter Your Email" />
                                    <button type="submit">Start Today</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
                <div className="col-lg-6 col-md-12 col-sm-12 image-column">
                    <div className="image-box">
                        <div className="user-thumb">
                            <figure className="user user-1"><Image src="/assets/images/resource/user-1.png" alt="Image" width={80} height={80} priority /></figure>
                            <figure className="user user-2"><Image src="/assets/images/resource/user-2.png" alt="Image" width={80} height={80} priority /></figure>
                            <figure className="user user-3"><Image src="/assets/images/resource/user-3.png" alt="Image" width={80} height={80} priority /></figure>
                            <figure className="user user-4"><Image src="/assets/images/resource/user-4.png" alt="Image" width={120} height={120} priority /></figure>
                            <figure className="user user-5"><Image src="/assets/images/resource/user-5.png" alt="Image" width={80} height={80} priority /></figure>
                            <figure className="user user-6"><Image src="/assets/images/resource/user-6.png" alt="Image" width={80} height={80} priority /></figure>
                            <figure className="user user-7"><Image src="/assets/images/resource/user-7.png" alt="Image" width={120} height={120} priority /></figure>
                        </div>
                        <figure className="image"><Image src="/assets/images/resource/laptop-2.png" alt="Image" width={787} height={471} priority /></figure>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
