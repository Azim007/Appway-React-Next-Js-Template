import Image from "next/image";
import Link from "next/link"
export default function error() {

    return (
        <>

            <section className="error-section centred">
                <div className="container">
                    <div className="content-box">
                    <figure className="error-image">
                        <Image
                        src="/assets/images/resource/error.png"
                        alt="Error"
                        width={897}
                        height={707}
                        priority
                        />
                    </figure>
                    <h1>Sorry, The page was not found</h1>
                    <div className="text">
                        We can&apos;t find the page that you&apos;re
                        <br />
                        looking for
                    </div>
                    <div className="btn-box">
                        <Link href="/" className="theme-btn-two">
                        Back To Home
                        </Link>
                    </div>
                    </div>
                </div>
            </section>
        </>
    )
}
