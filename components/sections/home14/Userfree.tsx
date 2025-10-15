import Link from "next/link";

export default function Userfree() {
  return (
    <section className="userfree-section centred">
        <div className="pattern-bg" style={{ backgroundImage: "url(assets/images/icons/pattern-20.png)" }}></div>
        <div className="container">
            <div className="content-box">
                <div className="text">View, Organize and Prioritize All of your Team&apos;s Projects</div>
                <h2>5,000,000+ organizations are already using Appwey</h2>
                <div className="btn-box"><Link href="/project-management">Start Your Free Trial</Link></div>
            </div>
        </div>
    </section>
  );
}
