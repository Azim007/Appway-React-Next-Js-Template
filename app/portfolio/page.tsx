'use client'
import React from 'react'
import Layout from "@/components/layout/Layout";
import dynamic from 'next/dynamic'
const PortfolioFilter1 = dynamic(() => import('@/components/elements/PortfolioFilter1'), { ssr: false,})
import Subscribe from "@/components/sections/home16/Subscribe";

export default function Portfolio_Page() {
  return (
    <Layout headerStyle={17} footerStyle={10} breadcrumbTitle="Portfolio 01">
      <section className="portfolio-section">
          <PortfolioFilter1/>
      </section>
      <Subscribe />
    </Layout>
  );
}
