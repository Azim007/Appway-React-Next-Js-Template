import Layout from "@/components/layout/Layout";
import Banner from "@/components/sections/home7/Banner";
import Device from "@/components/sections/home7/Device";
import Enterprise from "@/components/sections/home7/Enterprise";
import Feature from "@/components/sections/home7/Feature";
import Pricing from "@/components/sections/home7/Pricing";
import Subscribe from "@/components/sections/home7/Subscribe";
export default function Home_App_Showcase() {

    return (
        <Layout headerStyle={7} footerStyle={1}>
            <Banner/>
            <Feature/>
            <Enterprise/>
            <Device/>
            <Pricing/>
            <Subscribe/>
        </Layout>
    )
}
