'use client'
import { useState } from "react"
import Link from "next/link";

export default function Pricing() {
    const [activeIndex, setActiveIndex] = useState<number>(1);
    const handleOnClick = (index: number) => {
        setActiveIndex(index);
    }
  return (
    <section className="pricing-style-three">
        <div className="container">
            <div className="tabs-box">
                <div className="row">
                    <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                        <div className="content-box">
                            <div className="sec-title"><h2>Simple pricing. Advanced features.</h2></div>
                            <div className="text">Get everything you&apos;ll ever need to manage your paperwork. There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected you are going.</div>
                            <div className="tab-btn-box">
                                <ul className="tab-btns tab-buttons clearfix">
                                    <li onClick={() => handleOnClick(1)} className={activeIndex === 1 ? "tab-btn active-btn" : "tab-btn"}>Monthly</li>
                                    <li onClick={() => handleOnClick(2)} className={activeIndex === 2 ? "p-tab-btn active-btn" : "tab-btn"}>Yearly</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6 col-md-12 col-sm-12 inner-column">
                        <div className="inner-box centred">
                            <div className="tabs-content">
                                <div className={activeIndex === 1 ? "tab active-tab" : "tab"}>
                                    <div className="pricing-block-two">
                                        <div className="pricing-table">
                                            <div className="choice-box">Popular Choice</div>
                                            <div className="table-header">
                                                <h3 className="title">Business</h3>
                                                <div className="text">on the other hand</div>
                                                <h2 className="price">100<span> Per Month</span></h2>
                                            </div>
                                            <div className="table-content">
                                                <ul> 
                                                    <li>Free Customer Support</li>
                                                    <li>Free installation</li>
                                                    <li>Free Back-up</li>
                                                    <li>-</li>
                                                    <li>-</li>
                                                </ul>
                                            </div>
                                            <div className="table-footer">
                                                <Link href="/account-billing">Buy Now</Link>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="pricing-block-two">
                                        <div className="pricing-table">
                                            <div className="choice-box">Popular Choice</div>
                                            <div className="table-header">
                                                <h3 className="title">Standard</h3>
                                                <div className="text">on the other hand</div>
                                                <h2 className="price">100<span> Per Month</span></h2>
                                            </div>
                                            <div className="table-content">
                                                <ul> 
                                                    <li>Free Customer Support</li>
                                                    <li>Free installation</li>
                                                    <li>Free Back-up</li>
                                                    <li>-</li>
                                                    <li>-</li>
                                                </ul>
                                            </div>
                                            <div className="table-footer">
                                                <Link href="/account-billing">Buy Now</Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className={activeIndex === 2 ? "tab active-tab" : "tab"}>
                                    <div className="pricing-block-two">
                                        <div className="pricing-table">
                                            <div className="choice-box">Popular Choice</div>
                                            <div className="table-header">
                                                <h3 className="title">Business</h3>
                                                <div className="text">on the other hand</div>
                                                <h2 className="price">300<span> Per Year</span></h2>
                                            </div>
                                            <div className="table-content">
                                                <ul> 
                                                    <li>Free Customer Support</li>
                                                    <li>Free installation</li>
                                                    <li>Free Back-up</li>
                                                    <li>-</li>
                                                    <li>-</li>
                                                </ul>
                                            </div>
                                            <div className="table-footer">
                                                <Link href="/account-billing">Buy Now</Link>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="pricing-block-two">
                                        <div className="pricing-table">
                                            <div className="choice-box">Popular Choice</div>
                                            <div className="table-header">
                                                <h3 className="title">Standard</h3>
                                                <div className="text">on the other hand</div>
                                                <h2 className="price">100<span> Per Year</span></h2>
                                            </div>
                                            <div className="table-content">
                                                <ul> 
                                                    <li>Free Customer Support</li>
                                                    <li>Free installation</li>
                                                    <li>Free Back-up</li>
                                                    <li>-</li>
                                                    <li>-</li>
                                                </ul>
                                            </div>
                                            <div className="table-footer">
                                                <Link href="/account-billing">Buy Now</Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>           
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
