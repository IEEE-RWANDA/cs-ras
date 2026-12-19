import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { links, officers, pages, topics } from "@/site";
import { Action, TextLink, Callout, Section, Upcoming } from "@/ui";
import Archive from "@/Archive";
import archive from "@/archive.json";

type Props = { params: Promise<{ section: string }> };
export function generateStaticParams() {
  return Object.keys(pages).map((section) => ({ section }));
}
export const dynamicParams = false;
export async function generateMetadata({ params }: Props) {
  return { title: pages[(await params).section as keyof typeof pages] };
}
const intros = {
  about: [
    "About the joint chapter",
    "The IEEE Computer Society (CS) and the IEEE Robotics and Automation Society (RAS) share a joint chapter within the IEEE Rwanda Subsection.",
  ],
  events: [
    "Talks, workshops and visits",
    "Check the CS/RAS calendar or browse photos and event details from past IEEE Rwanda events.",
  ],
  team: [
    "Chapter team",
    "The committee plans the chapter’s activities. Volunteers can help run a workshop, host a visit or mentor students.",
  ],
  membership: [
    "Join the chapter",
    "You can join the IEEE Computer Society (CS), the IEEE Robotics and Automation Society (RAS) or both. The two societies share a chapter in Rwanda.",
  ],
  contact: [
    "Contact the chapter",
    "For membership questions, volunteer enquiries or event proposals, contact the CS/RAS Joint Chapter through the IEEE Rwanda Subsection.",
  ],
};
function About() {
  return (
    <>
      <section className="section">
        <div className="wrap split">
          <div>
            <h2>Why a joint chapter?</h2>
            <p>
              When a robot approaches an obstacle, its software has to recognise
              what’s ahead and its control system has to stop it in time.
              Testing those two functions together takes skills from both
              societies.
            </p>
            <p>
              The joint chapter gives students and engineers in Rwanda a place
              to work through problems like these together. Bring a prototype
              for feedback, present a paper or invite members to visit your lab.
            </p>
            <TextLink href="/events#archive">
              See past IEEE Rwanda events
            </TextLink>
          </div>
          <figure>
            <Image
              src="/zipline-visit.jpg"
              width={800}
              height={560}
              unoptimized
              alt="Visitors watching the monitoring screens at Zipline in Muhanga"
            />
            <figcaption>
              GRSS, IES and AESS visit to Zipline in Muhanga ·{" "}
              <a
                href={
                  archive.find((e) => e.image === "zipline-visit.jpg")
                    ?.imageSource
                }
              >
                IEEE Rwanda / Flickr
              </a>
            </figcaption>
          </figure>
        </div>
      </section>
      <Section title="Our two societies" tone="pale">
        <div className="split">
          <div>
            <h3>IEEE Computer Society</h3>
            <p>
              The Computer Society covers how we design, build and use
              computers. Its technical communities focus on areas such as
              software engineering, computer architecture and artificial
              intelligence.
            </p>
            <TextLink href={links.cs}>Explore IEEE CS</TextLink>
          </div>
          <div>
            <h3>IEEE Robotics and Automation Society</h3>
            <p>
              RAS members study how robots sense their surroundings, move and
              work alongside people. They also develop ways to automate tasks in
              factories, laboratories and other workplaces.
            </p>
            <TextLink href={links.ras}>Explore IEEE RAS</TextLink>
          </div>
        </div>
      </Section>
      <Section title="Technical areas">
        <div className="tiles">
          {topics.map(([title, text]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </Section>
      <Callout
        title="IEEE Rwanda Subsection"
        copy="Find other technical chapters and student branches in Rwanda through the Subsection."
        href={links.rwanda}
        label="Visit IEEE Rwanda"
      />
    </>
  );
}
function Events() {
  return (
    <>
      <Section title="Upcoming chapter events">
        <Upcoming />
      </Section>
      <Section
        title="Past events across IEEE Rwanda"

        tone="pale"
        id="archive"
      >
        <p>
          The Rwanda Subsection and its IEEE communities organised these events.
          Select a category to find event details and photos.
        </p>
        <Archive />
      </Section>
      <Callout
        title="Propose a session"
        copy="Send us a topic, a short description and a few dates that work for you."
        href="/contact"
        label="Get in touch"
      />
    </>
  );
}
const roles = [
  [
    "Chair",
    "Leads committee meetings and represents the chapter within IEEE Rwanda.",
  ],
  [
    "Vice Chair",
    "Plans the technical programme with speakers and event hosts.",
  ],
  ["Secretary", "Records meeting minutes and sends notices to members."],
  [
    "Treasurer",
    "Manages the chapter budget, records expenses and prepares financial reports.",
  ],
];
function Team() {
  return (
    <>
      <Section title={officers.length ? "Chapter officers" : "Committee roles"}>
        {officers.length ? (
          <div className="tiles">
            {officers.map((o) => (
              <article key={o.role}>
                <div className="tag">{o.role}</div>
                <h3>{o.name}</h3>
                <p>{o.affiliation}</p>
              </article>
            ))}
          </div>
        ) : (
          <>
            <p>
              To reach a specific officer,{" "}
              <Link href="/contact">contact IEEE Rwanda</Link> and mention the
              role and the CS/RAS Joint Chapter.
            </p>
            <div className="roles">
              {roles.map(([title, body]) => (
                <article key={title}>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
          </>
        )}
      </Section>
      <Section tone="pale" title="Volunteer with the chapter">
        <div className="split">
          <div>
            <h3>Students and early-career members</h3>
            <p>
              Start a study group, help a speaker test a demo or organise a
              workshop with your IEEE Student Branch.
            </p>
            <TextLink href="https://sac.ieeerwanda.org/student-branches">
              Find a student branch
            </TextLink>
          </div>
          <div>
            <h3>Researchers and engineers</h3>
            <p>
              Review student projects, lead a paper discussion or give a lab
              tour. Let us know what you work on and how much time you can
              offer.
            </p>
            <TextLink href="/contact">Offer to volunteer</TextLink>
          </div>
        </div>
      </Section>
    </>
  );
}
const benefits = [
  [
    "Technical communities",
    "Meet other members working on problems such as how to run a vision model on a small processor.",
  ],
  [
    "Publications and research",
    "Read about recent work in society journals and magazines and find out where to submit your own research.",
  ],
  [
    "Conferences and training",
    "Attend technical webinars and check which conferences offer reduced registration fees for members.",
  ],
  [
    "Activities in Rwanda",
    "Work with IEEE Student Branches to host talks, advise project teams or arrange visits to local companies.",
  ],
];
function Membership() {
  return (
    <>
      <Section title="Membership benefits">
        <div className="tiles">
          {benefits.map(([title, body]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </Section>
      <Section id="join" tone="pale" title="How to join">
        <ol className="steps">
          <li>
            <h3>Join IEEE or sign in</h3>
            <p>
              If you’re new to IEEE, choose student or professional membership.
              If you’re already a member, sign in and check that your address is
              up to date.
            </p>
            <TextLink href={links.join}>IEEE membership</TextLink>
          </li>
          <li>
            <h3>Choose your society</h3>
            <p>
              Add CS, RAS or both to your IEEE membership. Check the dues for
              each society before you pay.
            </p>
            <TextLink href={links.joinCS}>Computer Society</TextLink>
            <TextLink href={links.joinRAS}>
              Robotics and Automation Society
            </TextLink>
          </li>
          <li>
            <h3>Introduce yourself</h3>
            <p>
              Tell us what you’re working on and which topics you’d like to see
              at a chapter meeting.
            </p>
            <TextLink href="/contact">Contact the chapter</TextLink>
          </li>
        </ol>
      </Section>
      <Section title="Common questions">
        <div className="topics">
          <details>
            <summary>Do I need to join both societies?</summary>
            <p>
              No. Each society has its own membership. Members of either society
              can take part in the joint chapter in Rwanda.
            </p>
          </details>
          <details>
            <summary>Can I attend a session before joining?</summary>
            <p>
              It depends on the event. Check the registration page to see
              whether it’s open to non-members and whether there’s a fee.
            </p>
            <TextLink href="/events">See events</TextLink>
          </details>
          <details>
            <summary>How much does membership cost?</summary>
            <p>
              IEEE and society dues depend on your membership grade and when you
              join. Sign in to IEEE and review the full amount in your cart
              before payment.
            </p>
          </details>
        </div>
      </Section>
    </>
  );
}
function Contact() {
  return (
    <>
      <section className="section">
        <div className="wrap split">
          <div>
            <h2>IEEE Rwanda Subsection</h2>
            <p>
              Start your message with “CS/RAS Rwanda” so the Subsection knows
              which chapter you want to reach. Include your name and how we can
              get back to you.
            </p>
            <dl>
              <dt>Location</dt>
              <dd>Kigali, Rwanda · IEEE Region 8</dd>
              <dt>Subsection website</dt>
              <dd>
                <TextLink href={links.rwanda}>IEEE Rwanda</TextLink>
              </dd>
            </dl>
            <Action href={links.social}>IEEE Rwanda on LinkedIn</Action>
          </div>
          <div>
            <h2>Work with the chapter</h2>
            <div className="lines">
              <h3>Give a technical talk</h3>
              <p>
                What would you like to present, and who is it for? Suggest a
                date and tell us whether you can speak in person or online.
              </p>
            </div>
            <div className="lines">
              <h3>Host an industry visit</h3>
              <p>
                Tell us where the visit would take place, what members could see
                and how many visitors you can host. Mention any access
                requirements.
              </p>
            </div>
            <div className="lines">
              <h3>Support a student project</h3>
              <p>
                Tell us what you can offer a student team, whether it’s advice
                on a design, access to equipment or time in your lab.
              </p>
            </div>
          </div>
        </div>
      </section>
      <Callout
        title="Questions about joining?"
        copy="Find out how to add a society to your IEEE membership and where to check dues."
        href="/membership"
        label="Membership guide"
      />
    </>
  );
}
const sections = {
  about: About,
  events: Events,
  team: Team,
  membership: Membership,
  contact: Contact,
};
export default async function Page({ params }: Props) {
  const key = (await params).section as keyof typeof sections;
  if (!Object.hasOwn(sections, key)) notFound();
  const Content = sections[key];
  return (
    <>
      <section className="mast">
        <div className="wrap">
          <div className="crumb">
            <Link href="/">Home</Link> / {pages[key]}
          </div>
          <h1>{intros[key][0]}</h1>
          <p>{intros[key][1]}</p>
        </div>
      </section>
      <Content />
    </>
  );
}
