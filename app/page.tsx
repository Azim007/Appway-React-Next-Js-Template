
import Layout from "@/components/layout/Layout";
import Banner from "@/components/sections/home1/Banner";
import Download from "@/components/sections/home1/Download";
import Feature from "@/components/sections/home1/Feature";
import Feature_Three from "@/components/sections/home1/Feature_Three";
import Feature_Two from "@/components/sections/home1/Feature_Two";
import News from "@/components/sections/home1/News";
import Pricing from "@/components/sections/home1/Pricing";
import Subscribe from "@/components/sections/home1/Subscribe";
import Testimonial from "@/components/sections/home1/Testimonial";
import Video from "@/components/sections/home1/Video";
export default function Home_App_Landing() {

    return (
        <Layout headerStyle={1} footerStyle={1}>
            <Banner/>
            <Feature/>
            <Feature_Two/>
            <Feature_Three/>
            <Video/>
            <Pricing/>
            <Testimonial/>
            <Download/>
            <News/>
            <Subscribe/>
        </Layout>
    )
}
