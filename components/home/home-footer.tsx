"use client";

import Link from "next/link";
import logoIcon from "@/assets/malaika-logo-icon.svg";
import styles from "./home-page.module.css";
import { FaInstagram, FaTwitter, FaLinkedin } from "react-icons/fa6";
import { site } from "@/lib/site";
import {
  TrackedEmailLink,
  TrackedPhoneLink,
} from "@/components/analytics/tracked-links";

export function HomeFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <p className={styles.footerStatement}>
          Let&apos;s make your business <em>look good.</em>
        </p>
        <div className={styles.footerTop}>
          <div className={styles.footerBrand}>
            <img
              className={styles.brandIcon}
              src={logoIcon.src}
              alt=""
              width="160"
              height="170"
            />
            <span className={styles.wordmark} aria-hidden="true">
              MALAIKA<small>STUDIOS</small>
            </span>
          </div>
          <div className={styles.footerTag}>
            We build the website, and everything behind it.
          </div>
          <div className={styles.footerContact}>
            <TrackedEmailLink>{site.email}</TrackedEmailLink>
            <br />
            <TrackedPhoneLink placement="footer">
              +254 745 474 586
            </TrackedPhoneLink>
            <br />
            Nairobi / Remote / Global
          </div>
        </div>
        <div className={styles.footerLinks}>
          <Link href="/services/website-design-development">Websites</Link>
          <Link href="/services/ecommerce-website-kenya">Online shops</Link>
          <Link href="/services/brand-identity-digital-design">Branding</Link>
          <Link href="/services/whatsapp-email-crm-automation">Automation</Link>
          <Link href="/services/digital-growth-strategy-analytics">Growth</Link>
          <Link href="/services/website-redesign-kenya">Redesign</Link>
          <Link href="/services/mpesa-integration">M-Pesa</Link>
          <Link href="/services/custom-software-web-app-development">
            Software
          </Link>
          <Link href="/services/website-maintenance-hosting-kenya">
            Maintenance
          </Link>
          <Link href="/industries/event-business-website-design-kenya">
            Event businesses
          </Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/tools">Free tools</Link>
          <Link href="/privacy">Privacy</Link>
          <button
            type="button"
            onClick={() =>
              window.dispatchEvent(new Event("malaika:open-consent"))
            }
          >
            Cookie settings
          </button>
        </div>
        {/* Add social media links */}
        <div className={styles.footerSocial}>
          <a
            href="https://www.instagram.com/malaikastudios.ke/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Malaika Studios on Instagram"
          >
            <FaInstagram aria-hidden="true" />
          </a>
          <a
            href="https://www.x.com/rotsilabs/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Malaika Studios on X"
          >
            <FaTwitter aria-hidden="true" />
          </a>
          <a
            href="https://www.linkedin.com/in/alvin-victor-/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Malaika Studios on LinkedIn"
          >
            <FaLinkedin aria-hidden="true" />
          </a>
        </div>
        <div className={styles.footerBottom}>
          <span>© 2026 Malaika Studios. All rights reserved.</span>
          <span>
            Digital Presence by{" "}
            <a
              href="https://malaikastudios.co.ke"
              target="_blank"
              rel="noopener noreferrer"
            >
              Malaika Studios
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
