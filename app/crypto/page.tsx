
import Layout from "@/components/layout/Layout";
import Banner from "@/components/sections/home16/Banner";
import Control from "@/components/sections/home16/Control";
import Crypto from "@/components/sections/home16/Crypto";
import News from "@/components/sections/home16/News";
import Subscribe from "@/components/sections/home16/Subscribe";
import Team from "@/components/sections/home16/Team";
import Timeline from "@/components/sections/home16/Timeline";
import Transactions from "@/components/sections/home16/Transactions";
export default function Home_Crypto() {

    return (
        <Layout headerStyle={7} footerStyle={9}>
            <Banner/>
            <Transactions/>
            <Crypto/>
            <Timeline/>
            <Control/>
            <Team/>
            <News/>
            <Subscribe/>
        </Layout>
    )
}
