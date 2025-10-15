import Layout from "@/components/layout/Layout";
import Banner from "@/components/sections/home8/Banner";
import Clients from "@/components/sections/home8/Clients";
import Customer from "@/components/sections/home8/Customer";
import Feature from "@/components/sections/home8/Feature";
import Reasons from "@/components/sections/home8/Reasons";
import Subscribe from "@/components/sections/home8/Subscribe";
import Testimonial from "@/components/sections/home8/Testimonial";
export default function Home_Payment_Processing() {

    return (
        <Layout headerStyle={8} footerStyle={1}>
            <Banner/>
            <Reasons/>
            <Feature/>
            <Customer/>
            <Testimonial/>
            <Clients/>
            <Subscribe/>
        </Layout>
    )
}
