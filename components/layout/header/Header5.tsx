import Link from "next/link";
import Image from "next/image";
import MobileMenu from "../MobileMenu";
import Menu from "../Menu";

// ✅ Define props type
type Header5Props = {
  scroll: boolean;
  handleMobileMenu: () => void;
  handlePopup: () => void;
};

export default function Header5({ scroll, handleMobileMenu, handlePopup }: Header5Props) {
  return (
    <>
      {/* main header */}
      <header className={`main-header home-5 ${scroll ? "fixed-header" : ""}`}>
        <div className="outer-container">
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
                <div className="menu-right-content clearfix">
                    <div className="cart-box-outer">
                        <Link href="/app-showcase">
                            <i className="flaticon-bag-1"></i>
                            <span className="number">2</span>
                        </Link>
                    </div>
                    <div className="search-box-outer search-toggler" onClick={handlePopup}><i className="flaticon-search"></i></div>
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
