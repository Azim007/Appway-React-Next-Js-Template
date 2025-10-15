
import Layout from "@/components/layout/Layout";
import Award from "@/components/sections/home13/Award";
import Banner from "@/components/sections/home13/Banner";
import Chooseus from "@/components/sections/home13/Chooseus";
import Feature from "@/components/sections/home13/Feature";
import Pricing from "@/components/sections/home13/Pricing";
import Programming from "@/components/sections/home13/Programming";
import Testimonial from "@/components/sections/home13/Testimonial";
export default function Home_Crm_Management() {

    return (
        <Layout headerStyle={6} footerStyle={6}>
            <Banner/>
            <Award/>
            <Chooseus/>
            <Feature/>
            <Programming/>
            <Pricing/>
            <Testimonial/>
        </Layout>
    )
}
