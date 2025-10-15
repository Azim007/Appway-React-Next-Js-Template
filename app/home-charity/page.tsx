
import Layout from "@/components/layout/Layout";
import Banner from "@/components/sections/home19/Banner";
import Campaing from "@/components/sections/home19/Campaing";
import Clients from "@/components/sections/home19/Clients";
import Donate from "@/components/sections/home19/Donate";
import Events from "@/components/sections/home19/Events";
import Fundraising from "@/components/sections/home19/Fundraising";
import News from "@/components/sections/home19/News";
import Ourmission from "@/components/sections/home19/Ourmission";
import Popular from "@/components/sections/home19/Popular";
import Weworks from "@/components/sections/home19/Weworks";
export default function Home_Charity() {

    return (
        <Layout headerStyle={16} footerStyle={8}>
            <Banner/>
            <Ourmission/>
            <Popular/>
            <Weworks/>
            <Fundraising/>
            <Campaing/>
            <Donate/>
            <Events/>
            <News/>
            <Clients/>
        </Layout>
    )
}