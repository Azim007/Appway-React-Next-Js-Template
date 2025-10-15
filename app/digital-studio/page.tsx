
import Layout from "@/components/layout/Layout";
import Banner from "@/components/sections/home15/Banner";
import Case from "@/components/sections/home15/Case";
import Clients from "@/components/sections/home15/Clients";
import Counter from "@/components/sections/home15/Counter";
import Estimate from "@/components/sections/home15/Estimate";
import Feature from "@/components/sections/home15/Feature";
import Pricing from "@/components/sections/home15/Pricing";
import Testimonial from "@/components/sections/home15/Testimonial";
import Website from "@/components/sections/home15/Website";
import Work from "@/components/sections/home15/Work";
export default function Home_Digital_Studio() {

    return (
        <Layout headerStyle={13} footerStyle={8}>
            <Banner/>
            <Work/>
            <Feature/>
            <Case/>
            <Counter/>
            <Testimonial/>
            <Pricing/>
            <Website/>
            <Clients/>
            <Estimate/>
        </Layout>
    )
}
