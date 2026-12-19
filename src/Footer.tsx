import Link from "next/link";
import Image from "next/image";
import { links } from "@/site";
import styles from "./Footer.module.css";

const chapterLinks = [
  { href: "/about", label: "About the chapter" },
  { href: "/events", label: "Events" },
  { href: "/team", label: "Chapter team" },
  { href: "/membership", label: "Membership" },
  { href: "/contact", label: "Contact" },
];

const ieeeLinks = [
  { href: "https://www.ieee.org", label: "IEEE.org" },
  { href: links.cs, label: "IEEE Computer Society" },
  { href: links.ras, label: "IEEE Robotics and Automation Society" },
  { href: "https://ieeexplore.ieee.org/", label: "IEEE Xplore" },
  { href: links.join, label: "Join IEEE" },
];
const legalLinks = [
  {
    href: "https://www.ieee.org/security-privacy.html",
    label: "IEEE Privacy Policy",
  },
  {
    href: "https://www.ieee.org/accessibility-statement.html",
    label: "Accessibility",
  },
  {
    href: "https://www.ieee.org/about/corporate/governance/p9-26.html",
    label: "Nondiscrimination Policy",
  },
  {
    href: "https://www.ieee.org/about/ethics/index.html",
    label: "IEEE Ethics Reporting",
  },
];

function LinkList({ items }: { items: typeof chapterLinks }) {
  return (
    <ul>
      {items.map(({ href, label }) => (
        <li key={href}>
          {href.startsWith("/") ? (
            <Link href={href}>{label}</Link>
          ) : (
            <a href={href} target="_blank" rel="noopener noreferrer">
              {label}
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}
export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.columns}`}>
        <div>
          <Link href="/" className={styles.logos}>
            <Image
              unoptimized
              src="/cs.png"
              width={140}
              height={54}
              alt="IEEE Computer Society"
            />
            <Image
              unoptimized
              src="/ras.png"
              width={100}
              height={37}
              alt="IEEE Robotics and Automation Society"
            />
          </Link>
          <p>
            The IEEE CS/RAS Rwanda Joint Chapter represents the IEEE Computer
            Society and the IEEE Robotics and Automation Society within the IEEE
            Rwanda Subsection.
          </p>
          <a
            className={styles.social}
            href={links.social}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              width="16"
              height="16"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden
            >
              <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13zM7.12 20.45H3.55V9h3.57v11.45z" />
            </svg>
            IEEE CS/RAS Rwanda on LinkedIn
          </a>
        </div>
        <div>
          <h2>Chapter</h2>
          <LinkList items={chapterLinks} />
        </div>
        <div>
          <h2>IEEE resources</h2>
          <LinkList items={ieeeLinks} />
        </div>
        <div>
          <h2>Get in touch</h2>
          <ul>
            <li>
              <a href={links.rwanda}>IEEE Rwanda Subsection</a>
            </li>
            <li>Kigali, Rwanda</li>
            <li>
              <Link href="/contact">Contact the chapter</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className={styles.legal}>
        <div className="wrap">
          <LinkList items={legalLinks} />
          <div className={styles.copyright}>
            <p>
              © {new Date().getFullYear()} IEEE CS/RAS Rwanda Joint Chapter. All
              rights reserved.
            </p>
            <p>IEEE Rwanda Subsection · Region 8</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
