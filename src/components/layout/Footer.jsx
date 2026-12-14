import Link from "next/link";
import { NAV, SERVICES, SITE } from "@/src/data/site";
import Icon from "@/src/components/common/Icon";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link href="/" aria-label="Seniorz Dev home">
            <img
              src="/images/logo.png"
              alt="Seniorz Dev"
              width={190}
              height={33}
              style={{
                objectFit: "contain",
                display: "block",
              }}
            />
          </Link>

          <p>
            Websites, applications and intelligent digital solutions for
            ambitious businesses.
          </p>

          <Link href="/contact" className="footer-cta">
            Start a project <Icon name="ArrowUpRight" size={18} />
          </Link>
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="footer-title">Company</h2>
          <ul>
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer services">
          <h2 className="footer-title">Services</h2>
          <ul>
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link href={`/services#${s.slug}`}>{s.title}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="footer-title">Contact</h2>
          <ul className="footer-contact">
            <li>
              <Icon name="Mail" size={18} />
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </li>

            <li>
              <Icon name="Mail" size={18} />
              <a href={`mailto:${SITE.projectsEmail}`}>{SITE.projectsEmail}</a>
            </li>

            {SITE.phoneVerified && (
              <li>
                <Icon name="Phone" size={18} />
                <a href={`tel:${SITE.phoneHref}`}>{SITE.phone}</a>
              </li>
            )}

            <li>
              <Icon name="MapPin" size={18} />
              <span>{SITE.country} · Working with clients worldwide</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>
          © {new Date().getFullYear()} {SITE.name}. All rights reserved.
        </p>
        <p>{SITE.tagline}</p>
      </div>
    </footer>
  );
}
