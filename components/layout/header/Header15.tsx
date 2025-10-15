import Link from "next/link";
import Image from "next/image";
import MobileMenu from "../MobileMenu";
import Menu from "../Menu";

// ✅ Define props type
type Header15Props = {
  scroll: boolean;
  handleMobileMenu: () => void;
};

export default function Header15({ scroll, handleMobileMenu }: Header15Props) {
  return (
    <>
      {/* main header */}
      <header className={`main-header style-three ${scroll ? "fixed-header" : ""}`}>
        <div className="header-top">
            <div className="container">
                <div className="inner-container clearfix">
                    <ul className="header-info pull-left">
                        <li><i className="fas fa-phone-volume"></i><Link href="tel:0092155596">009-215-5596</Link></li>
                        <li><i className="far fa-envelope"></i><Link href="mailto:info@domain.com">info@domain.com</Link></li>
                    </ul>
                    <ul className="header-nav pull-right">
                        <li><Link href="/web-hosting">Login</Link></li>
                        <li><Link href="/web-hosting">Support</Link></li>
                    </ul>
                </div>
            </div>
        </div>
        <div className="header-upper">
            <div className="outer-container">
                <div className="container">
                    <div className="main-box clearfix">
                    <div className="logo-box pull-left">
                        <figure className="logo"><Link href="/"><Image src="/assets/images/logo-3.png" alt="Logo Image" width={198} height={51} priority /></Link></figure>
                    </div>
                    <div className="menu-area pull-right clearfix">
                        <div className="mobile-nav-toggler" onClick={handleMobileMenu}>
                        <i className="icon-bar"></i>
                        <i className="icon-bar"></i>
                        <i className="icon-bar"></i>
                        </div>

                        <nav className="main-menu navbar-expand-md navbar-light clearfix">
                        <div
                            className="collapse navbar-collapse show clearfix"
                            id="navbarSupportedContent"
                        >
                            <Menu/>
                        </div>
                        </nav>
                        <div className="btn-box"><Link href="/digital-studio">Started Now</Link></div>
                    </div>
                    </div>
                </div>
            </div>
        </div>

        {/* sticky header */}
        <div className={`sticky-header ${scroll ? "animated slideInDown" : ""}`}>
          <div className="container">
              <div className="logo-box">
                  <figure className="logo"><Link href="/"><Image src="/assets/images/small-logo.png" alt="Logo Image" width={180} height={45} priority /></Link></figure>
              </div>
              <div className="menu-area">
                <div className="mobile-nav-toggler" onClick={handleMobileMenu}>
                  <i className="icon-bar"></i>
                  <i className="icon-bar"></i>
                  <i className="icon-bar"></i>
                </div>

                <nav className="main-menu navbar-expand-md navbar-light clearfix">
                  <div
                    className="collapse navbar-collapse show clearfix"
                    id="navbarSupportedContent"
                  >
                    <Menu/>
                  </div>
                </nav>
              </div>
          </div>
        </div>

        {/* ✅ Fixed MobileMenu props */}
        <MobileMenu
          isSidebar={false}
          handleMobileMenu={handleMobileMenu}
          handleSidebar={() => {}}
        />
      </header>
    </>
  );
}
