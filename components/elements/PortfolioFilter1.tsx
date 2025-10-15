"use client";
import Image from "next/image";
import Link from "next/link";
import Isotope from "isotope-layout";
import { useEffect, useRef, useState, useCallback } from "react";

interface PortfolioFilterProps {
  defaultFilter?: 1;
}

export default function PortfolioFilter1({}: PortfolioFilterProps) {
  const isotope = useRef<Isotope | null>(null);
  const [filterKey, setFilterKey] = useState("*");

  // Initialize Isotope
  useEffect(() => {
    const iso = new Isotope(".items-container", {
      itemSelector: ".masonry-item",
      percentPosition: true,
      masonry: { columnWidth: ".masonry-item" },
      transitionDuration: "0.75s",
    });
    isotope.current = iso;

    return () => iso.destroy();
  }, []);

  // Apply filter
  useEffect(() => {
    if (isotope.current) {
      filterKey === "*"
        ? isotope.current.arrange({ filter: "*" })
        : isotope.current.arrange({ filter: `.${filterKey}` });
    }
  }, [filterKey]);

  const handleFilterKeyChange = useCallback(
    (key: string) => () => setFilterKey(key),
    []
  );

  const activeBtn = (value: string) => (value === filterKey ? "filter active" : "filter");

  return (
    <div className="container">
      <div className="sortable-masonry">
        <div className="filters">
            <ul className="filter-tabs filter-btns centred clearfix">
              <li className={activeBtn("*")} onClick={handleFilterKeyChange("*")}>
                All
              </li>
              <li className={activeBtn("cat-2")} onClick={handleFilterKeyChange("cat-2")}>
                Design
              </li>
              <li className={activeBtn("cat-3")} onClick={handleFilterKeyChange("cat-3")}>
                Branding
              </li>
              <li className={activeBtn("cat-4")} onClick={handleFilterKeyChange("cat-4")}>
                Graphic
              </li>
            </ul>
        </div>

        <div className="items-container row clearfix">
          {/* Example item */}
          <div className="col-lg-6 col-md-6 col-sm-12 masonry-item small-column cat-1 cat-2 cat-4">
            <div className="portfolio-block-one">
                <div className="image-box">
                    <figure className="image"><Image src="/assets/images/gallery/p1.jpg" alt="Image" width={571} height={307} priority /></figure>
                    <div className="content-box">
                        <div className="inner">
                            <div className="title">Photo. Ui - Ux</div>
                            <h3><Link href="/portfolio-details">Logo Design</Link></h3>
                        </div>
                    </div>
                </div>
            </div>
          </div>

          <div className="col-lg-6 col-md-6 col-sm-12 masonry-item small-column at-1 cat-3 cat-2">
            <div className="portfolio-block-one">
                <div className="image-box">
                    <figure className="image"><Image src="/assets/images/gallery/p2.jpg" alt="Image" width={571} height={307} priority /></figure>
                    <div className="content-box">
                        <div className="inner">
                            <div className="title">Photo. Ui - Ux</div>
                            <h3><Link href="/portfolio-details">Logo Design</Link></h3>
                        </div>
                    </div>
                </div>
            </div>
          </div>

          <div className="col-lg-6 col-md-6 col-sm-12 masonry-item small-column cat-1 cat-2 cat-4">
            <div className="portfolio-block-one">
                <div className="image-box">
                    <figure className="image"><Image src="/assets/images/gallery/p3.jpg" alt="Image" width={571} height={307} priority /></figure>
                    <div className="content-box">
                        <div className="inner">
                            <div className="title">Photo. Ui - Ux</div>
                            <h3><Link href="/portfolio-details">Logo Design</Link></h3>
                        </div>
                    </div>
                </div>
            </div>
          </div>

          <div className="col-lg-6 col-md-6 col-sm-12 masonry-item small-column cat-1 cat-3 cat-4">
            <div className="portfolio-block-one">
                <div className="image-box">
                    <figure className="image"><Image src="/assets/images/gallery/p4.jpg" alt="Image" width={571} height={307} priority /></figure>
                    <div className="content-box">
                        <div className="inner">
                            <div className="title">Photo. Ui - Ux</div>
                            <h3><Link href="/portfolio-details">Logo Design</Link></h3>
                        </div>
                    </div>
                </div>
            </div>
          </div>

          <div className="col-lg-6 col-md-6 col-sm-12 masonry-item small-column cat-1 cat-2 cat-4">
            <div className="portfolio-block-one">
                <div className="image-box">
                    <figure className="image"><Image src="/assets/images/gallery/p5.jpg" alt="Image" width={571} height={307} priority /></figure>
                    <div className="content-box">
                        <div className="inner">
                            <div className="title">Photo. Ui - Ux</div>
                            <h3><Link href="/portfolio-details">Logo Design</Link></h3>
                        </div>
                    </div>
                </div>
            </div>
          </div>

          <div className="col-lg-6 col-md-6 col-sm-12 masonry-item small-column cat-1 cat-3 cat-2">
            <div className="portfolio-block-one">
                <div className="image-box">
                    <figure className="image"><Image src="/assets/images/gallery/p6.jpg" alt="Image" width={571} height={307} priority /></figure>
                    <div className="content-box">
                        <div className="inner">
                            <div className="title">Photo. Ui - Ux</div>
                            <h3><Link href="/portfolio-details">Logo Design</Link></h3>
                        </div>
                    </div>
                </div>
            </div>
        </div>

          {/* Repeat other items similarly */}
        </div>
      </div>
    </div>
  );
}
