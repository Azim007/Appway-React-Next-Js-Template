// components/layout/Footer.tsx
// ✅ Server Component (no "use client" needed)

import Footer1 from "./footer/Footer1";
import Footer2 from "./footer/Footer2";
import Footer3 from "./footer/Footer3";
import Footer4 from "./footer/Footer4";
import Footer5 from "./footer/Footer5";
import Footer6 from "./footer/Footer6";
import Footer7 from "./footer/Footer7";
import Footer8 from "./footer/Footer8";
import Footer9 from "./footer/Footer9";
import Footer10 from "./footer/Footer10";

interface FooterProps {
  style?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
}

/**
 * Footer Component
 * 
 * This component dynamically renders a footer style based on the "style" prop.
 * It runs on the server by default (no client-side JS needed).
 */
export default function Footer({ style = 1 }: FooterProps) {
  switch (style) {
    case 10:
      return <Footer10 />;
    case 9:
      return <Footer9 />;
    case 8:
      return <Footer8 />;
    case 7:
      return <Footer7 />;
    case 6:
      return <Footer6 />;
    case 5:
      return <Footer5 />;
    case 4:
      return <Footer4 />;
    case 3:
      return <Footer3 />;
    case 2:
      return <Footer2 />;
    default:
      return <Footer1 />;
  }
}
