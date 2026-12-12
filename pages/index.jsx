import Seo from "@/src/components/common/Seo";
import CtaBanner from "@/src/components/common/CtaBanner";
import Layout from "@/src/components/layout/Layout";
import Collaboration from "@/src/components/home/Collaboration";
import FeaturedProjects from "@/src/components/home/FeaturedProjects";
import Hero from "@/src/components/home/Hero";
import Intro from "@/src/components/home/Intro";
import Process from "@/src/components/home/Process";
import ServicesGrid from "@/src/components/home/ServicesGrid";
import TechStack from "@/src/components/home/TechStack";
import WhyUs from "@/src/components/home/WhyUs";
import { SITE } from "@/src/data/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/images/icon-512.png`,
  email: SITE.email,
  description: SITE.description,
  address: { "@type": "PostalAddress", addressCountry: SITE.countryCode },
};

export default function Home() {
  return (
    <Layout>
      <Seo path="/" jsonLd={jsonLd} />
      <Hero />
      <Intro />
      <ServicesGrid />
      <WhyUs />
      <TechStack />
      <Process />
      <FeaturedProjects />
      <Collaboration />
      <CtaBanner />
    </Layout>
  );
}
