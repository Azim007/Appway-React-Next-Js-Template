import Link from "next/link";

export default function Reasons() {
  return (
    <section className="reasons-section">
        <div className="container">
            <div className="sec-title center">
                <h2>Reasons to use Dashcre</h2>
                <p>Know what you can do Online</p>
            </div>
            <div className="inner-content">
                <div className="row">
                    <div className="col-lg-4 col-md-6 col-sm-12 single-column">
                        <div className="single-item wow flipInY" data-wow-delay="00ms" data-wow-duration="1500ms">
                            <div className="inner-box">
                                <div className="icon-box"><i className="flaticon-credit-card"></i></div>
                                <h3><Link href="/payment-processing">Seamless Payment</Link></h3>
                                <div className="text">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ab dolores ea fugiat nesciunt quisquam. Assumenda dolore error nulla pariatur voluptatem?</div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-sm-12 single-column">
                        <div className="single-item wow flipInY" data-wow-delay="300ms" data-wow-duration="1500ms">
                            <div className="inner-box">
                                <div className="icon-box"><i className="flaticon-diagram"></i></div>
                                <h3><Link href="/payment-processing">Insightfull Analytics</Link></h3>
                                <div className="text">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ab dolores ea fugiat nesciunt quisquam. Assumenda dolore error nulla pariatur voluptatem?</div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-sm-12 single-column">
                        <div className="single-item wow flipInY" data-wow-delay="300ms" data-wow-duration="1500ms">
                            <div className="inner-box">
                                <div className="icon-box"><i className="flaticon-payment"></i></div>
                                <h3><Link href="/payment-processing">Online Wallet</Link></h3>
                                <div className="text">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ab dolores ea fugiat nesciunt quisquam. Assumenda dolore error nulla pariatur voluptatem?</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
