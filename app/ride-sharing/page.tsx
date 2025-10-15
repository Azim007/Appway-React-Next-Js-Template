
import Layout from "@/components/layout/Layout";
import Banner from "@/components/sections/home17/Banner";
import Download from "@/components/sections/home17/Download";
import News from "@/components/sections/home17/News";
import Rider from "@/components/sections/home17/Rider";
import Ridesharing from "@/components/sections/home17/Ridesharing";
import Whereyou from "@/components/sections/home17/Whereyou";
import Testimonial from "@/components/sections/home8/Testimonial";
export default function Home_Ride_Sharing() {

    return (
        <Layout headerStyle={14} footerStyle={8}>
            <Banner/>
            <Rider/>
            <Whereyou/>
            <Ridesharing/>
            <Testimonial/>
            <News/>
            <Download/>
        </Layout>
    )
}
