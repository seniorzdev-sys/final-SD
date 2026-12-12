import Button from "@/src/components/common/Button";
import Seo from "@/src/components/common/Seo";
import SplitHeading from "@/src/components/common/SplitHeading";
import Layout from "@/src/components/layout/Layout";

export default function NotFound() {
  return (
    <Layout>
      <Seo title="Page not found" path="/404" noindex />
      <section className="page-hero not-found">
        <div className="container">
          <SplitHeading as="h1" className="page-title">
            This page doesn't exist.
          </SplitHeading>
          <p className="lead page-lead">The link may be outdated or mistyped. Let's get you back on track.</p>
          <div className="hero-actions">
            <Button href="/">Back to home</Button>
            <Button href="/contact" variant="ghost">
              Contact us
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
