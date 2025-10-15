import Layout from "@/components/layout/Layout";
import Subscribe from "@/components/sections/home1/Subscribe";
import Banner from "@/components/sections/home4/Banner";
import Feature from "@/components/sections/home4/Feature";
import Pricing from "@/components/sections/home4/Pricing";
import Service from "@/components/sections/home4/Service";
import Testimonial from "@/components/sections/home4/Testimonial";
export default function Home_Account_Billing() {

    return (
        <Layout headerStyle={4} footerStyle={2}>
            <Banner/>
            <Service/>
            <Feature/>
            <Testimonial/>
            <Pricing/>
            <Subscribe/>
        </Layout>
    )
}
