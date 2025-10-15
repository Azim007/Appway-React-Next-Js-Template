'use client'
import React from 'react'
import Layout from "@/components/layout/Layout";
import dynamic from 'next/dynamic'
const PortfolioFilter3 = dynamic(() => import('@/components/elements/PortfolioFilter3'), { ssr: false,})
import Subscribe from "@/components/sections/home16/Subscribe";

export default function Portfolio_Page_Three() {
  return (
    <Layout headerStyle={17} footerStyle={10} breadcrumbTitle="Portfolio 03">
      <section className="portfolio-section">
          <PortfolioFilter3/>
      </section>
      <Subscribe />
    </Layout>
  );
}
