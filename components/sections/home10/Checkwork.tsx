
import Link from "next/link";

export default function Checkwork() {
  return (
    <section className="check-work">
        <div className="container">
            <div className="inner-box">
                <div className="sec-title center"><h2>Check Your Website<br />Ready To Grow for your website Now</h2></div>
                <form action="/digital-marketing" method="post" className="check-form">
                    <div className="form-group">
                        <input type="text" name="web_url" placeholder="Web URL"/>
                        <input type="email" name="email" placeholder="Email Address"/>
                        <button type="submit">Check Now</button>
                    </div>
                </form>
                <div className="text">please check our <Link href="/digital-marketing">Privacy Policy</Link> to find out how we manage and protect your date</div>
            </div>
        </div>
    </section>
  );
}
