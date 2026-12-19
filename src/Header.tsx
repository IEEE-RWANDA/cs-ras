"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { pages } from "./site";

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <div className="wrap bar">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <Image
            className="csLogo"
            src="/cs.png"
            width={390}
            height={150}
            alt="IEEE Computer Society"
            unoptimized
            priority
          />
          <Image
            className="rasLogo"
            src="/ras.png"
            width={1274}
            height={469}
            alt="IEEE Robotics and Automation Society"
            unoptimized
            priority
          />
          <span>
            Rwanda<small>Joint Chapter</small>
          </span>
        </Link>
        <nav aria-label="Main" id="nav" className={open ? "open" : ""}>
          {Object.entries(pages).map(([slug, title]) => (
            <Link
              key={slug}
              href={"/" + slug}
              onClick={() => setOpen(false)}
              aria-current={path === "/" + slug ? "page" : undefined}
            >
              {title}
            </Link>
          ))}
        </nav>
        <Link
          className="join"
          href="/membership#join"
          onClick={() => setOpen(false)}
        >
          Join <span>the chapter</span>
        </Link>
        <button
          aria-controls="nav"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              d={open ? "M4 4l16 16M4 20 20 4" : "M2 5h20M2 12h20M2 19h20"}
            />
          </svg>
        </button>
      </div>
    </header>
  );
}
