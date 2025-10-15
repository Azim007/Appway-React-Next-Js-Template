import Layout from "@/components/layout/Layout";
import Feature from "@/components/sections/home3/Feature";
import Banner from "@/components/sections/home3/Banner";
import Clients from "@/components/sections/home3/Clients";
import Inside from "@/components/sections/home3/Inside";
import Testimonial from "@/components/sections/home3/Testimonial";
import News from "@/components/sections/home1/News";
import Pricing from "@/components/sections/home3/Pricing";
import Subscribe from "@/components/sections/home3/Subscribe";
export default function Home_Seo() {

    return (
        <Layout headerStyle={3} footerStyle={2}>
            <Banner/>
            <Clients/>
            <Inside/>
            <Feature/>
            <Testimonial/>
            <News/>
            <Pricing/>
            <Subscribe/>
        </Layout>
    )
}
