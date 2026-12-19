import Gallery from "@/Gallery";
import { Action, Callout, Stories, TextLink, Upcoming, Section } from "@/ui";
import archive from "@/archive.json";
import { events, topics } from "@/site";

export default function Home() {
  return (
    <>
      <Gallery>
        <h1>
          <span>
            IEEE Computer Society and IEEE Robotics and Automation Society
          </span>{" "}
          Rwanda Joint Chapter
        </h1>
        <p>
          For students, researchers and engineers working in computing, robotics
          and automation in Rwanda.
        </p>
        <div className="actions">
          <Action href="/membership">Become a member</Action>
          <TextLink href="/events">View events</TextLink>
        </div>
      </Gallery>
      <section className="section">
        <div className="wrap split introduction">
          <div>
            <div className="eyebrow">Our chapter</div>
            <h2>Two societies in Rwanda</h2>
          </div>
          <div>
            <p className="lead">
              The Computer Society and the Robotics and Automation Society share
              a joint chapter within the IEEE Rwanda Subsection.
            </p>
            <p>
              Members of either society can bring a prototype to a technical
              discussion, present research or invite students and fellow
              engineers to visit their lab.
            </p>
            <TextLink href="/about">About the chapter</TextLink>
          </div>
        </div>
      </section>
      {events.length > 0 && (
        <Section title="Upcoming events">
          <Upcoming />
        </Section>
      )}
      <section className="section pale">
        <div className="wrap">
          <div className="eyebrow">Across IEEE Rwanda</div>
          <div className="sectionHead">
            <h2>Past events and visits</h2>
            <TextLink href="/events#archive">View all events</TextLink>
          </div>
          <Stories
            items={archive.filter((e) =>
              ["metaverse.jpg", "zipline-visit.jpg", "volkswagen.jpg"].includes(
                e.image,
              ),
            )}
          />
        </div>
      </section>
      <section className="section">
        <div className="wrap split">
          <div>
            <div className="eyebrow">Technical interests</div>
            <h2>Computing and robotics</h2>
            <p>
              What would you like to explore at a chapter meeting? Here are a
              few questions for discussion.
            </p>
            <TextLink href="/contact">Propose a session</TextLink>
          </div>
          <div className="topics">
            {topics.map(([title, body]) => (
              <details key={title}>
                <summary>{title}</summary>
                <p>{body}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <Callout
        title="Get involved"
        copy="Help organise a workshop, mentor a student team or host a technical visit."
        href="/team"
        label="Volunteer with the chapter"
      />
    </>
  );
}
