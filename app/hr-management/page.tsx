import Layout from "@/components/layout/Layout";
import Video from "@/components/sections/home6/Video";
import Banner from "@/components/sections/home6/Banner";
import Industries from "@/components/sections/home6/Industries";
import Inquiry from "@/components/sections/home6/Inquiry";
import Recruitment from "@/components/sections/home6/Recruitment";
import Testimonial from "@/components/sections/home6/Testimonial";
import Subscribe from "@/components/sections/home6/Subscribe";
export default function Home_App_Showcase() {

    return (
        <Layout headerStyle={6} footerStyle={1}>
            <Banner/>
            <Recruitment/>
            <Inquiry/>
            <Industries/>
            <Video/>
            <Testimonial/>
            <Subscribe/>
        </Layout>
    )
}
