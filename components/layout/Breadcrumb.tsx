import React from "react";
import Link from "next/link";
import Image from "next/image";

interface BreadcrumbProps {
  breadcrumbTitle: string;
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ breadcrumbTitle }) => {
  return (

    <section className="page-title" style={{ backgroundImage: "url(assets/images/background/pagetitle-bg.png)" }}>
        <div className="anim-icons">
            <div className="icon icon-1"><Image src="/assets/images/icons/anim-icon-17.png" alt="Image" width={33} height={33} priority /></div>
            <div className="icon icon-2 rotate-me"><Image src="/assets/images/icons/anim-icon-18.png" alt="Image" width={40} height={40} priority /></div>
            <div className="icon icon-3 rotate-me"><Image src="/assets/images/icons/anim-icon-19.png" alt="Image" width={45} height={45} priority /></div>
            <div className="icon icon-4"></div>
        </div>
        <div className="container">
            <div className="content-box clearfix">
                <div className="title-box pull-left">
                    <h1>{ breadcrumbTitle }</h1>
                    <p>Reach out to the world&apos;s most reliable IT services.</p>
                </div>
                <ul className="bread-crumb pull-right">
                    <li>{ breadcrumbTitle }</li>
                    <li><Link href="/">Home</Link></li>
                </ul>
            </div>
        </div>
    </section>
  );
};

export default Breadcrumb;
