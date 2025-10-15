
import Layout from "@/components/layout/Layout";
import Clients from "@/components/sections/innerpage/Clients";
import Subscribe from "@/components/sections/home16/Subscribe";
import Testimonial from "@/components/sections/home9/Testimonial";
import Testimonial_Inner_One from "@/components/sections/innerpage/Testimonial";
import Testimonial_Inner_Two from "@/components/sections/innerpage/TestimonialTwo";
import Testimonial_Inner_Three from "@/components/sections/innerpage/TestimonialThree";

export default function Testimonial_Page() {

  return (
    <Layout headerStyle={17} footerStyle={10} breadcrumbTitle="Testimonial 01">
      <Testimonial />
      <Testimonial_Inner_One />
      <Testimonial_Inner_Two />
      <Testimonial_Inner_Three />
      <Subscribe />
      <Clients />
    </Layout>
  );
}
