
import Layout from "@/components/layout/Layout";
import Banner from "@/components/sections/home14/Banner";
import Clients from "@/components/sections/home14/Clients";
import Feature_Two from "@/components/sections/home14/Feature_Two";
import Feature from "@/components/sections/home14/Feature";
import Userfree from "@/components/sections/home14/Userfree";
import Management from "@/components/sections/home14/Management";
import Pricing from "@/components/sections/home3/Pricing";
import Subscribe from "@/components/sections/home14/Subscribe";
export default function Home_Project_Management() {

    return (
        <Layout headerStyle={12} footerStyle={7}>
            <Banner/>
            <Clients/>
            <Feature/>
            <Feature_Two/>
            <Userfree/>
            <Management/>
            <Pricing/>
            <Subscribe/>
        </Layout>
    )
}
