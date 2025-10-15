
import Layout from "@/components/layout/Layout";
import Banner from "@/components/sections/home12/Banner";
import Clients from "@/components/sections/home12/Clients";
import Designe from "@/components/sections/home12/Designe";
import Process from "@/components/sections/home12/Process";
import Solution from "@/components/sections/home12/Solution";
import Streamline from "@/components/sections/home12/Streamline";
import Working from "@/components/sections/home12/Working";
export default function Home_Prototype_Wireframing() {

    return (
        <Layout headerStyle={11} footerStyle={5}>
            <Banner/>
            <Clients/>
            <Designe/>
            <Solution/>
            <Process/>
            <Working/>
            <Streamline/>
        </Layout>
    )
}
