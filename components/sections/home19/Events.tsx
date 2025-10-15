"use client";

import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import VideoModal from "../../elements/VideoPopup";

export default function Events() {
  const events = [
    { day: 10, month: "Feb 2019", start: "Jan 19, 2022", end: "Jan 18, 2025", title: "Give gifts that Deliver Hope!" },
    { day: 12, month: "Feb 2019", start: "Jan 20, 2021", end: "Jan 25, 2025", title: "60s Fundraising Night" },
    { day: 15, month: "Feb 2019", start: "Jan 20, 2021", end: "Jan 22, 2025", title: "Wales Biggest Summer Fair" },
    { day: 10, month: "Feb 2019", start: "Jan 19, 2022", end: "Jan 18, 2025", title: "Give gifts that Deliver Hope!" },
    { day: 12, month: "Feb 2019", start: "Jan 20, 2021", end: "Jan 25, 2025", title: "60s Fundraising Night" },
    { day: 15, month: "Feb 2019", start: "Jan 20, 2021", end: "Jan 22, 2025", title: "Wales Biggest Summer Fair" },
  ];

  return (
    <section className="events-section">
      <div className="container">
        <div className="row">
          {/* Left Column: Vertical Slider */}
          <div className="col-lg-6 col-md-12 col-sm-12 content-column">
            <div id="content_block_52">
                <div className="content-box">
                    <div className="sec-title">
                        <h2>Upcoming Events</h2>
                        <p>The Gorib charity provides enhanced services over and above what the NHS funds. Our upcoming events.</p>
                    </div>

                    <Swiper className="events-slide"
                        direction="vertical"
                        slidesPerView={3}
                        spaceBetween={40}
                        loop={true}
                        autoplay={{ delay: 2500, disableOnInteraction: false }}
                        modules={[Autoplay]}
                        style={{ height: "530px" }}
                    >
                        {events.map((event, idx) => (
                        <SwiperSlide key={idx}>
                            <div className="single-item">
                            <div className="inner-box">
                                <div className="date">{event.day} <span>{event.month}</span></div>
                                <ul className="info-box clearfix">
                                <li>Start: {event.start}</li>
                                <li>End: {event.end}</li>
                                </ul>
                                <h4><Link href="#">{event.title}</Link></h4>
                            </div>
                            </div>
                        </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>
          </div>

          {/* Right Column: Video */}
          <div className="col-lg-6 col-md-12 col-sm-12 inner-column">
            <div id="video_block_02">
                <div className="inner-box">
                    <div className="btn-box">
                        <Link href="#" className="theme-btn">
                        Visit More <i className="fas fa-angle-right"></i>
                        </Link>
                    </div>
                    <figure className="image-box">
                        <div className="pattern-bg">
                        <div className="pattern-1" style={{ backgroundImage: "url(/assets/images/icons/pattern-39.png)" }}></div>
                        <div className="pattern-2" style={{ backgroundImage: "url(/assets/images/icons/pattern-40.png)" }}></div>
                        </div>
                        <Image src="/assets/images/resource/event-1.png" alt="Event" width={708} height={520} />
                    </figure>
                    <div className="video-btn">
                        <VideoModal/>
                    </div>
                </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
