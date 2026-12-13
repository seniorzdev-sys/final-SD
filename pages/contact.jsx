import { useRouter } from "next/router";
import ContactForm from "@/src/components/common/ContactForm";
import Icon from "@/src/components/common/Icon";
import PageHero from "@/src/components/common/PageHero";
import Seo from "@/src/components/common/Seo";
import Layout from "@/src/components/layout/Layout";
import { SITE } from "@/src/data/site";
import { SERVICE_OPTIONS } from "@/src/utils/validate";

export default function Contact() {
  const { query } = useRouter();
  const preset =
    typeof query.service === "string" && SERVICE_OPTIONS.includes(query.service)
      ? query.service
      : "";
  return (
    <Layout>
      <Seo
        title="Contact"
        path="/contact"
        description="Tell Seniorz Dev about your project. We'll reply with honest next steps."
      />
      <PageHero
        eyebrow="START A CONVERSATION"
        title="Your next digital product starts with a conversation."
        text="Share your business challenge, product idea or technology goals. Together we can explore the right approach, clarify requirements and define a practical scope for your next digital project."
        image="/images/optimized/hero-contact.webp"
        imageAlt="Illustrative business consultation with a laptop and application workflow presentation"
        primary={{ href: "#contact-form", label: "Tell Us About Your Project" }}
        secondary={{ href: "/services", label: "Explore Our Services" }}
        caption="Illustrative consultation scene · From discovery to a clear project scope"
      />
      <section className="section tight page-content-screen" id="contact-form">
        <div className="container contact-grid">
          <div className="contact-form-wrap" data-reveal>
            <ContactForm initialService={preset} />
          </div>
          <aside className="contact-info" data-reveal>
            <h2>Connect with our team.</h2>
            <ul>
              <li>
                <Icon name="Mail" size={20} />
                <div>
                  <strong>General enquiries</strong>
                  <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                </div>
              </li>
              <li>
                <Icon name="Mail" size={20} />
                <div>
                  <strong>New projects</strong>
                  <a href={`mailto:${SITE.projectsEmail}`}>
                    {SITE.projectsEmail}
                  </a>
                </div>
              </li>
              {SITE.phoneVerified && (
                <li>
                  <Icon name="Phone" size={20} />
                  <div>
                    <strong>Phone</strong>
                    <a href={`tel:${SITE.phoneHref}`}>{SITE.phone}</a>
                  </div>
                </li>
              )}
              <li>
                <Icon name="MapPin" size={20} />
                <div>
                  <strong>Location</strong>
                  <span>{SITE.country}, working with clients worldwide</span>
                </div>
              </li>
            </ul>
            <h3>Your next steps</h3>
            <ol className="next-steps">
              <li>We review your business goals and technical requirements.</li>
              <li>
                We clarify requirements and suggest a discovery conversation.
              </li>
              <li>
                We outline a proposed scope and next steps for your review.
              </li>
            </ol>
          </aside>
        </div>
      </section>
    </Layout>
  );
}
