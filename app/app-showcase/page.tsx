import Layout from "@/components/layout/Layout";
import Application from "@/components/sections/home5/Application";
import Banner from "@/components/sections/home5/Banner";
import Clients from "@/components/sections/home5/Clients";
import Download from "@/components/sections/home5/Download";
import Innovative from "@/components/sections/home5/Innovative";
import Optimization from "@/components/sections/home5/Optimization";
import Subscribe from "@/components/sections/home5/Subscribe";
import Testimonial from "@/components/sections/home5/Testimonial";
export default function Home_App_Showcase() {

    return (
        <Layout headerStyle={5} footerStyle={1}>
            <Banner/>
            <Innovative/>
            <Download/>
            <Application/>
            <Clients/>
            <Optimization/>
            <Testimonial/>
            <Subscribe/>
        </Layout>
    )
}
