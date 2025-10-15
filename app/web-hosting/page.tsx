
import Layout from "@/components/layout/Layout";
import Banner from "@/components/sections/home18/Banner";
import Domain from "@/components/sections/home18/Domain";
import Hosting from "@/components/sections/home18/Hosting";
import Increase from "@/components/sections/home18/Increase";
import Managed from "@/components/sections/home18/Managed";
import Price from "@/components/sections/home18/Price";
import Service from "@/components/sections/home18/Service";
import Subscribe from "@/components/sections/home18/Subscribe";
import Testimonial from "@/components/sections/home18/Testimonial";
export default function Home_Web_Hosting() {

    return (
        <Layout headerStyle={15} footerStyle={9}>
            <Banner/>
            <Domain/>
            <Hosting/>
            <Increase/>
            <Price/>
            <Service/>
            <Managed/>
            <Testimonial/>
            <Subscribe/>
        </Layout>
    )
}
