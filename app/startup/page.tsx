import Layout from "@/components/layout/Layout";
import Banner from "@/components/sections/home9/Banner";
import Clients from "@/components/sections/home9/Clients";
import Dashboard from "@/components/sections/home9/Dashboard";
import Subscribe from "@/components/sections/home9/Subscribe";
import Support from "@/components/sections/home9/Support";
import Testimonial from "@/components/sections/home9/Testimonial";
import Trusted from "@/components/sections/home9/Trusted";
export default function Home_Startup() {

    return (
        <Layout headerStyle={9} footerStyle={3}>
            <Banner/>
            <Dashboard/>
            <Support/>
            <Trusted/>
            <Testimonial/>
            <Subscribe/>
            <Clients/>
        </Layout>
    )
}
