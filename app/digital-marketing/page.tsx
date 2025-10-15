
import Layout from "@/components/layout/Layout";
import Banner from "@/components/sections/home10/Banner";
import Checkwork from "@/components/sections/home10/Checkwork";
import Clients from "@/components/sections/home10/Clients";
import Counter from "@/components/sections/home10/Counter";
import Marketing from "@/components/sections/home10/Marketing";
import News from "@/components/sections/home10/News";
import Service from "@/components/sections/home10/Service";
import Solve from "@/components/sections/home10/Solve";
import Testimonial from "@/components/sections/home10/Testimonial";
export default function Home_Digital_Marketing() {

    return (
        <Layout headerStyle={10} footerStyle={4}>
            <Banner/>
            <Clients/>
            <Service/>
            <Solve/>
            <Counter/>
            <Marketing/>
            <Testimonial/>
            <News/>
            <Checkwork/>
        </Layout>
    )
}
