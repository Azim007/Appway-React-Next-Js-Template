import Link from "next/link";

export default function Domain() {

  return (
    <section className="domain-section">
        <div className="container">
            <div className="inner-container">
                <div className="sec-title center"><h2>Looking For Domain Name?</h2></div>
                <div className="search-form">
                    <form action="/web-hosting" method="post">
                        <div className="form-group">
                            <input type="text" name="domain_name" placeholder="Enter Your Domain Name" required />
                            <button type="submit">Search Now</button>
                        </div>
                    </form>
                </div>
                <ul className="domain-name clearfix">
                    <li><Link href="/web-hosting"><span>.com</span> $6.50</Link></li>
                    <li><Link href="/web-hosting"><span>.sg</span> $10</Link></li>
                    <li><Link href="/web-hosting"><span>.info</span> $11</Link></li>
                    <li><Link href="/web-hosting"><span>.co</span> $9.50</Link></li>
                    <li><Link href="/web-hosting"><span>.net</span> $7.50</Link></li>
                </ul>
            </div>
        </div>
    </section>
  );
}
