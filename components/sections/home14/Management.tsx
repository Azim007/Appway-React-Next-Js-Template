import Link from "next/link";
import Image from "next/image";
export default function Management() {
  return (
    <section className="powerful-management">
        <div className="container">
            <div className="sec-title center"><h2>Appway Powerful<br />Management Integration</h2></div>
            <div className="row align-items-center">
                <div className="col-lg-5 col-md-12 col-sm-12 content-column">
                    <div id="content_block_36">
                        <div className="content-box">
                            <h2>Best in class for flexibility & ease of use</h2>
                            <div className="text">Use Appway the way you want. Appway offers a top-notch ecosystem of integration apps so you can seamlessly connect with the apps you use every day. Appway well documented and easy to use APIs give you the flexibility to build your own integration to maximize your productivity and efficiency.</div>
                            <div className="btn-box"><Link href="/project-management" className="theme-btn-two">See all integrations</Link></div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-7 col-md-12 col-sm-12 inner-column">
                    <div id="content_block_37">
                        <div className="inner-box">
                            <ul className="company-list clearfix">
                                <li>
                                    <Link href="/project-management">
                                        <figure className="company-logo"><Image src="/assets/images/icons/logo-1.png" alt="Image" width={85} height={60} priority /></figure>
                                        salesforce
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/project-management">
                                        <figure className="company-logo"><Image src="/assets/images/icons/logo-2.png" alt="Image" width={85} height={60} priority /></figure>
                                        Google
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/project-management">
                                        <figure className="company-logo"><Image src="/assets/images/icons/logo-3.png" alt="Image" width={85} height={60} priority /></figure>
                                        Slack
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/project-management">
                                        <figure className="company-logo"><Image src="/assets/images/icons/logo-4.png" alt="Image" width={85} height={60} priority /></figure>
                                        Jira
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/project-management">
                                        <figure className="company-logo"><Image src="/assets/images/icons/logo-5.png" alt="Image" width={85} height={60} priority /></figure>
                                        Microsoft
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/project-management">
                                        <figure className="company-logo"><Image src="/assets/images/icons/logo-6.png" alt="Image" width={85} height={60} priority /></figure>
                                        Tableau
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
