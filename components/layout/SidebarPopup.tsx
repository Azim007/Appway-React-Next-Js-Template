import Link from "next/link";
import Image from "next/image";

type SidebarPopupProps = {
  isOpen: boolean;
  onClose: () => void;
};

const SidebarPopup: React.FC<SidebarPopupProps> = ({ isOpen, onClose }) => {
  return (
    <div className={`xs-sidebar-group info-group info-sidebar ${isOpen ? "active" : ""}`}>
      {/* Overlay */}
      <div className="xs-overlay xs-bg-black"></div>

      {/* Sidebar Content */}
      <div className="xs-sidebar-widget">
        <div className="sidebar-widget-container">
          <div className="widget-heading">
            <button
              onClick={onClose}
              className="close-side-widget"
            >
              <i className="fal fa-times"></i>
            </button>
          </div>

          <div className="sidebar-textwidget">
            <div className="sidebar-info-contents">
              <div className="content-inner">
                {/* Logo */}
                <div className="logo">
                  <Link href="/">
                    <Image
                      src="/assets/images/logo-2.png"
                      alt="Company Logo"
                      width={198}
                      height={51}
                      priority
                    />
                  </Link>
                </div>

                {/* About Us */}
                <div className="content-box">
                  <h4>About Us</h4>
                  <p className="text">
                    Lorem ipsum dolor amet consectetur sed do eiusmod tempor incididunt
                    ut labore. Lorem ipsum dolor amet consectetur adipisicing sed do
                    eiusmod tempor incididunt ut labore.
                  </p>
                  <Link href="/" className="theme-btn-two">
                    Explore
                  </Link>
                </div>

                {/* Contact Info */}
                <div className="contact-info">
                  <h4>Contact Info</h4>
                  <ul>
                    <li>Chicago 12, Melbourne City, USA</li>
                    <li>
                      <a href="tel:+8801682648101">+88 01682648101</a>
                    </li>
                    <li>
                      <a href="mailto:info@example.com">info@example.com</a>
                    </li>
                  </ul>
                </div>

                {/* Social Box */}
                <ul className="social-box flex gap-3 mt-4">
                  <li className="facebook">
                    <Link href="/">
                      <i className="fab fa-facebook-f"></i>
                    </Link>
                  </li>
                  <li className="twitter">
                    <Link href="/">
                      <i className="fab fa-twitter"></i>
                    </Link>
                  </li>
                  <li className="linkedin">
                    <Link href="/">
                      <i className="fab fa-linkedin-in"></i>
                    </Link>
                  </li>
                  <li className="instagram">
                    <Link href="/">
                      <i className="fab fa-instagram"></i>
                    </Link>
                  </li>
                  <li className="youtube">
                    <Link href="/">
                      <i className="fab fa-youtube"></i>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SidebarPopup;
