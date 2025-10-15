import Link from "next/link";
import Image from "next/image";
import MobileMenu from "../MobileMenu";
import Menu from "../Menu";

// ✅ Define props type
type Header2Props = {
  scroll: boolean;
  handleMobileMenu: () => void;
  handleSidebar: () => void;
};

export default function Header2({ scroll, handleMobileMenu, handleSidebar }: Header2Props) {
  return (
    <>
      {/* main header */}
      <header className={`main-header ${scroll ? "fixed-header" : ""}`}>
        <div className="outer-container">
          <div className="nav-box">
                <div className="nav-btn nav-toggler navSidebar-button clearfix" onClick={handleSidebar}>
                    <span className="icon"></span>
                    <span className="icon"></span>
                    <span className="icon"></span>
                </div>
            </div>
          <div className="container">
            <div className="main-box clearfix">
              <div className="logo-box pull-left">
                  <figure className="logo"><Link href="/"><Image src="/assets/images/logo-2.png" alt="Logo Image" width={198} height={51} priority /></Link></figure>
              </div>
              <div className="menu-area pull-right">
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
          handleSidebar={handleSidebar}
        />
      </header>
    </>
  );
}
