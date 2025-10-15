
import Layout from "@/components/layout/Layout";
import Clients from "@/components/sections/innerpage/Clients";
import Subscribe from "@/components/sections/home16/Subscribe";
import About from "@/components/sections/innerpage/About";
import Video from "@/components/sections/home1/Video";
import Funfact from "@/components/sections/innerpage/Funfact";

export default function About_Page() {

  return (
    <Layout headerStyle={17} footerStyle={10} breadcrumbTitle="About Us">
      <About />
      <Video />
      <Funfact />
      <Subscribe />
      <Clients />
    </Layout>
  );
}
