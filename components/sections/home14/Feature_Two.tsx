import Link from "next/link";
import Image from "next/image";
import Tilt from "../../elements/Tilt";

export default function Feature_Two() {
  return (
    <section className="feature-style-12">
        <div className="container">
            <div className="sec-title center">
                <h2>Struggling To Manage<br />Growing Projects?</h2>
            </div>
            <div className="inner-content">
                <div className="inner-box">
                    <div className="row align-items-center">
                        <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                            <div id="content_block_35">
                                <div className="content-box wow fadeInLeft" data-wow-delay="00ms" data-wow-duration="1500ms">
                                    <div className="sec-title"><h2>Real-time Work Visibility</h2></div>
                                    <div className="text">
                                        <p>Appway interactive Gantt Chart gives you full project scope and optimizes planning with critical path analysis, while advanced Reporting and Workload view let you monitor project progress and resource utilization in real time.</p>
                                        <p>Keeping track of every detail and every task to ensure all elements are in place on launch day was a challenge; Appway enables us to do it  more accurately, thereby decreasing our costs.</p>
                                    </div>
                                    <div className="btn-box"><Link href="/project-management" className="theme-btn">Read More<i className="fas fa-angle-right"></i></Link></div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-12 col-sm-12 image-column">
                            <div id="image_block_35">
                                <div className="image-box wow slideInRight" data-wow-delay="00ms" data-wow-duration="1500ms">
                                    <Tilt>
                                        <figure className="image clearfix"><Image src="/assets/images/resource/illustration-27.png" alt="Image" width={572} height={610} priority /></figure>
                                    </Tilt>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="inner-box">
                    <div className="row align-items-center">
                        <div className="col-lg-6 col-md-12 col-sm-12 image-column">
                            <div id="image_block_35">
                                <div className="image-box wow slideInLeft" data-wow-delay="00ms" data-wow-duration="1500ms">
                                    <Tilt>
                                        <figure className="image clearfix js-tilt"><Image src="/assets/images/resource/illustration-28.png" alt="Image" width={571} height={549} priority /></figure>
                                    </Tilt>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                            <div id="content_block_35">
                                <div className="content-box margin_left_30 wow fadeInRight" data-wow-delay="00ms" data-wow-duration="1500ms">
                                    <div className="sec-title"><h2>Efficient Resource Management</h2></div>
                                    <div className="text">
                                        <p>Wrike&apos;s resource management tools have a simple drag-and-drop interface that help you easily balance team workload to avoid burnout and increase ROI. Reprioritize projects based on team capacity and business objectives.</p>
                                        <p>The Workload view makes me better at my job because I can see exactly what every person on my team is working on.</p>
                                    </div>
                                    <div className="btn-box"><Link href="/project-management" className="theme-btn">Read More<i className="fas fa-angle-right"></i></Link></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="inner-box">
                    <div className="row align-items-center">
                        <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                            <div id="content_block_35">
                                <div className="content-box wow fadeInLeft" data-wow-delay="00ms" data-wow-duration="1500ms">
                                    <div className="sec-title"><h2>Customized Automated Workflows</h2></div>
                                    <div className="text">
                                        <p>Create templates to standardize project processes across the organization, decreasing repetitive work and saving you time. Customize workflows for unique project needs to avoid unnecessary or irrelevant actions.</p>
                                        <p>Templatizing project tasks, assignees, timelines, and dependencies, rather than having to re-create these workflows from scratch, is a big time-saver.</p>
                                    </div>
                                    <div className="btn-box"><Link href="/project-management" className="theme-btn">Read More<i className="fas fa-angle-right"></i></Link></div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-12 col-sm-12 image-column">
                            <div id="image_block_35">
                                <div className="image-box wow slideInRight" data-wow-delay="00ms" data-wow-duration="1500ms">
                                    <Tilt>
                                        <figure className="image clearfix js-tilt"><Image src="/assets/images/resource/illustration-29.png" alt="Image" width={568} height={588} priority /></figure>
                                    </Tilt>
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
