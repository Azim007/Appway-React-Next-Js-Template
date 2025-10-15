// components/layout/Header.tsx
'use client';

import { useState, useEffect, useCallback } from "react";
import BackToTop from "../elements/BackToTop";
import DataBg from "../elements/DataBg";
import SearchPopup from "./SearchPopup";
import SidebarPopup from "./SidebarPopup";

import Header1 from "./header/Header1";
import Header2 from "./header/Header2";
import Header3 from "./header/Header3";
import Header4 from "./header/Header4";
import Header5 from "./header/Header5";
import Header6 from "./header/Header6";
import Header7 from "./header/Header7";
import Header8 from "./header/Header8";
import Header9 from "./header/Header9";
import Header10 from "./header/Header10";
import Header11 from "./header/Header11";
import Header12 from "./header/Header12";
import Header13 from "./header/Header13";
import Header14 from "./header/Header14";
import Header15 from "./header/Header15";
import Header16 from "./header/Header16";
import Header17 from "./header/Header17";

interface HeaderProps {
  /** Choose header style (1–6) */
  style?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17;
}

export default function Header({ style = 1 }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenu, setMobileMenu] = useState(false);
  const [isPopupOpen, setPopupOpen] = useState(false);
  const [isSidebar, setSidebar] = useState(false);
  const handleSidebar = () => setSidebar((s) => !s);

  // Scroll detection
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 100);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Toggle mobile menu
  const handleMobileMenu = useCallback(() => {
    setMobileMenu((prev) => !prev);
    if (typeof document !== "undefined") {
      document.body.classList.toggle("mobile-menu-visible", !isMobileMenu);
    }
  }, [isMobileMenu]);

  // Toggle search popup
  const handlePopup = useCallback(() => {
    setPopupOpen((prev) => !prev);
  }, []);

  const headerProps = {
    scroll: isScrolled,
    isMobileMenu,
    handleMobileMenu,
    handlePopup,
    handleSidebar,
  };

  // Map header styles
  const headers = {
    1: <Header1 {...headerProps} />,
    2: <Header2 {...headerProps} />,
    3: <Header3 {...headerProps} />,
    4: <Header4 {...headerProps} />,
    5: <Header5 {...headerProps} />,
    6: <Header6 {...headerProps} />,
    7: <Header7 {...headerProps} />,
    8: <Header8 {...headerProps} />,
    9: <Header9 {...headerProps} />,
    10: <Header10 {...headerProps} />,
    11: <Header11 {...headerProps} />,
    12: <Header12 {...headerProps} />,
    13: <Header13 {...headerProps} />,
    14: <Header14 {...headerProps} />,
    15: <Header15 {...headerProps} />,
    16: <Header16 {...headerProps} />,
    17: <Header17 {...headerProps} />,
  } as const;

  return (
    <>
      {/* Background animation / image */}
      <DataBg />

      {/* Header variant */}
      {headers[style] ?? <Header1 {...headerProps} />}

      {/* Search popup */}
      <SearchPopup isPopup={isPopupOpen} handlePopup={handlePopup} />
      {/* sidebar popup */}
      <SidebarPopup isOpen={isSidebar} onClose={handleSidebar} />
      {/* Back to top button */}
      <BackToTop scroll={isScrolled} />
    </>
  );
}
