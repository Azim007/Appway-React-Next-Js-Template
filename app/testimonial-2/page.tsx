
import Layout from "@/components/layout/Layout";
import Clients from "@/components/sections/innerpage/Clients";
import Subscribe from "@/components/sections/home16/Subscribe";
import Testimonial from "@/components/sections/home11/Testimonial";
import Testimonial_Inner_Four from "@/components/sections/innerpage/TestimonialFour";
import Testimonial_Inner_Five from "@/components/sections/innerpage/TestimonialFive";
import Testimonial_Inner_Six from "@/components/sections/innerpage/TestimonialSix";

export default function Testimonial_Page() {

  return (
    <Layout headerStyle={17} footerStyle={10} breadcrumbTitle="Testimonial 02">
      <Testimonial />
      <Testimonial_Inner_Four />
      <Testimonial_Inner_Five />
      <Testimonial_Inner_Six />
      <Subscribe />
      <Clients />
    </Layout>
  );
}
