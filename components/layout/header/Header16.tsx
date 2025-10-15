import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import MobileMenu from "../MobileMenu";
import Menu from "../Menu";
import DonatePopup from "../DonatePopup";

// Props type
type Header16Props = {
  scroll: boolean;
  handleMobileMenu: () => void;
};

export default function Header16({ scroll, handleMobileMenu }: Header16Props) {
  const [isDonateOpen, setIsDonateOpen] = useState(false);

  return (
    <>
      {/* main header */}
      <header className={`main-header home-19 ${scroll ? "fixed-header" : ""}`}>
        <div className="outer-container">
          <div className="container">
            <div className="main-box clearfix">
              <div className="logo-box pull-left">
                <figure className="logo">
                  <Link href="/">
                    <Image
                      src="/assets/images/logo-3.png"
                      alt="Logo Image"
                      width={198}
                      height={51}
                      priority
                    />
                  </Link>
                </figure>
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
                    <Menu />
                  </div>
                </nav>

                {/* ✅ Donate Button */}
                <div className="btn-box">
                  <button
                    onClick={() => setIsDonateOpen(true)}
                    className="donate-box-btn"
                  >
                    Donate Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* sticky header */}
        <div className={`sticky-header ${scroll ? "animated slideInDown" : ""}`}>
          <div className="container">
            <div className="logo-box">
              <figure className="logo">
                <Link href="/">
                  <Image
                    src="/assets/images/small-logo.png"
                    alt="Logo Image"
                    width={180}
                    height={45}
                    priority
                  />
                </Link>
              </figure>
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
                  <Menu />
                </div>
              </nav>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <MobileMenu
          isSidebar={false}
          handleMobileMenu={handleMobileMenu}
          handleSidebar={() => {}}
        />
      </header>

      {/* ✅ Donate Popup */}
      <DonatePopup isOpen={isDonateOpen} onClose={() => setIsDonateOpen(false)} />
    </>
  );
}
