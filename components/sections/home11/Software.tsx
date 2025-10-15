import Link from "next/link";
import Image from "next/image";
export default function Software() {
  return (
    <section className="software-product" style={{ backgroundImage: "url(assets/images/background/softwere-product-bg.png)" }}>
        <div className="container">
            <div className="row">
                <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                    <div id="content_block_30">
                        <div className="content-box">
                            <div className="sec-title"><h2>We love building meaningful and useful software products</h2></div>
                            <div className="text">Tickety-boo cheers plastered twit chimney pot off his nut hotpot spend a penny have it, so I said squiffy A bit of how&apos;s your father mufty pukka knees up absolutely bladdered brown bread, James Bond boot spiffing ummm I&apos;m telling vagabond arse over tit burke.</div>
                            <div className="btn-box"><Link href="/cloud-saas">Learn More</Link></div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-6 col-md-12 col-sm-12 image-column">
                    <div id="image_block_29">
                        <div className="image-box wow slideInRight" data-wow-delay="00ms" data-wow-duration="1500ms">
                            <figure className="image clearfix float-bob-y"><Image src="/assets/images/resource/pc-1.png" alt="Image" width={575} height={620} priority /></figure>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
