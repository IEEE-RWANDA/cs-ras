import Link from "next/link";

export function Action({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link className="button" href={href}>
      {children}
    </Link>
  );
}

import { links, events } from "./site";
import archive from "./archive.json";
import Image from "next/image";

export function TextLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className="textLink">
      {children}
    </Link>
  );
}
export function Section({
  title,
  tag,
  children,
  tone = "",
  id,
}: {
  title: string;
  tag?: string;
  children: React.ReactNode;
  tone?: string;
  id?: string;
}) {
  return (
    <section id={id} className={"section " + tone}>
      <div className="wrap">
        {tag && <div className="tag">{tag}</div>}
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  );
}
export function Callout({
  title,
  copy,
  href,
  label,
}: {
  title: string;
  copy: string;
  href: string;
  label: string;
}) {
  return (
    <section className="callout">
      <div className="wrap">
        <div>
          <h2>{title}</h2>
          <p>{copy}</p>
        </div>
        <Action href={href}>{label}</Action>
      </div>
    </section>
  );
}
export function Upcoming() {
  return events.length ? (
    events.map((e) => (
      <article className="listing" key={e.url}>
        <div className="tag">{e.date}</div>
        <div>
          <h3>{e.title}</h3>
          <p>{e.location}</p>
        </div>
        <TextLink href={e.url}>Event details</TextLink>
      </article>
    ))
  ) : (
    <div className="notice">
      <p>No upcoming CS/RAS events are listed yet.</p>
      <TextLink href={links.social}>IEEE CS/RAS Rwanda on LinkedIn</TextLink>
    </div>
  );
}
export function Stories({ items }: { items: typeof archive }) {
  return (
    <div className="stories">
      {items.map((e) => (
        <article key={e.url}>
          <a
            href={e.imageSource}
            className="photo"
            aria-label={e.title + " on IEEE Rwanda’s Flickr"}
          >
            <Image
              unoptimized
              width={640}
              height={400}
              src={"/" + e.image}
              alt={e.imageAlt}
            />
          </a>
          <div className="storyBody">
            <div className="tag">{e.kind}</div>
            <h3>{e.title}</h3>
            <p className="meta">
              <time dateTime={e.date}>
                {new Date(e.date).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                  timeZone: "UTC",
                })}
              </time>{" "}
              · {e.location}
            </p>
            <p>{e.blurb}</p>
            <div className="actions">
              {e.url !== e.galleryUrl && (
                <TextLink href={e.url}>Event details</TextLink>
              )}
              <TextLink href={e.galleryUrl}>Photos</TextLink>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
