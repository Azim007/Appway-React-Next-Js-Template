
import Layout from "@/components/layout/Layout";
import Banner from "@/components/sections/home11/Banner";
import Betterlook from "@/components/sections/home11/Betterlook";
import Clients from "@/components/sections/home11/Clients";
import Feature from "@/components/sections/home11/Feature";
import Organization from "@/components/sections/home11/Organization";
import Security from "@/components/sections/home11/Security";
import Software from "@/components/sections/home11/Software";
import Subscribe from "@/components/sections/home11/Subscribe";
import Testimonial from "@/components/sections/home11/Testimonial";
export default function Home_Cloud_SaaS() {

    return (
        <Layout headerStyle={9} footerStyle={1}>
            <Banner/>
            <Organization/>
            <Security/>
            <Feature/>
            <Clients/>
            <Software/>
            <Testimonial/>
            <Betterlook/>
            <Subscribe/>
        </Layout>
    )
}
