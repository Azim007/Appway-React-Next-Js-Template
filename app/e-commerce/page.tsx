import Layout from "@/components/layout/Layout";
import Subscribe from "@/components/sections/home1/Subscribe";
import Banner from "@/components/sections/home2/Banner";
import Feature from "@/components/sections/home2/Feature";
import Make from "@/components/sections/home2/Make";
import Management from "@/components/sections/home2/Management";
import Service from "@/components/sections/home2/Service";
import Testimonial from "@/components/sections/home2/Testimonial";
export default function Home_E_Commerce() {

    return (
        <Layout headerStyle={2} footerStyle={1}>
            <Banner/>
            <Service/>
            <Feature/>
            <Management/>
            <Testimonial/>
            <Make/>
            <Subscribe/>
        </Layout>
    )
}
