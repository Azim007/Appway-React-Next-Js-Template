'use client'
import React from 'react'
import Layout from "@/components/layout/Layout";
import dynamic from 'next/dynamic'
const PortfolioFilter2 = dynamic(() => import('@/components/elements/PortfolioFilter2'), { ssr: false,})
import Subscribe from "@/components/sections/home16/Subscribe";

export default function Portfolio_Page_Two() {
  return (
    <Layout headerStyle={17} footerStyle={10} breadcrumbTitle="Portfolio 02">
      <section className="portfolio-section">
          <PortfolioFilter2/>
      </section>
      <Subscribe />
    </Layout>
  );
}
