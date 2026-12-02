import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ApiTestingArt, ReviewArt, WebTestingArt } from "@/components/sections/ServiceArt";

const services = [
  {
    number: "01.",
    title: "Web Application Testing",
    text: "A comprehensive penetration test designed to identify exploitable vulnerabilities in websites and web applications. Testing covers authentication, authorization, session handling, input handling, and the business actions those controls are meant to protect.",
    points: [
      "Login, roles, and session controls",
      "Injection, cross-site scripting, and unsafe file handling",
      "Flows such as checkout, account changes, and admin actions",
    ],
    art: "web",
  },
  {
    number: "02.",
    title: "API Penetration Testing",
    text: "A targeted security assessment of REST, GraphQL, SOAP, and other application programming interfaces. The assessment examines authentication, object-level access, schema exposure, and how data moves between services.",
    points: [
      "Tokens, API keys, and broken access control",
      "REST resources and GraphQL query depth",
      "TLS, rate limits, and errors that leak data",
    ],
    art: "api",
  },
  {
    number: "03.",
    title: "Security Review",
    text: "A limited preliminary review that provides an initial view of potential security weaknesses in a web application or API. The review helps identify obvious exposure and shows where a full penetration test should go next.",
    points: [
      "Public endpoints and obvious misconfiguration",
      "A high-level look at authentication and data exposure",
      "A short list of what a full test should cover",
    ],
    art: "review",
  },
] as const;

function ServiceArtwork({ name }: { name: (typeof services)[number]["art"] }) {
  if (name === "web") return <WebTestingArt />;
  if (name === "api") return <ApiTestingArt />;
  return <ReviewArt />;
}

/**
 * Home page introduction to the three testing services.
 * The heading sits above the cards. Cards stack in a zigzag and enter from alternating sides.
 */
export function ServiceOverview() {
  return (
    <section id="services" className="bg-page py-16 md:py-24">
      <Container>
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold tracking-[0.18em] text-white/70 uppercase">
            Services
          </p>
          <h2 className="mt-3 text-4xl leading-tight font-bold tracking-tight text-white sm:text-5xl">
            Elite Security Testing
          </h2>
          <p className="mt-6 text-[15px] leading-7 text-muted">
            We deliver meticulous defense strategies through elite penetration
            testing. Our experts identify and remediate critical vulnerabilities
            in your digital infrastructure with precision and authority.
          </p>
        </Reveal>

        <div className="mt-12 flex flex-col gap-6">
          {services.map((service, index) => {
            const fromLeft = index % 2 === 0;

            return (
              <div
                key={service.number}
                className={fromLeft ? "md:mr-[16%] lg:mr-[22%]" : "md:ml-[16%] lg:ml-[22%]"}
              >
                <Reveal from={fromLeft ? "left" : "right"} delay={index * 140}>
                  <article className="glass glass-lift group overflow-hidden rounded-3xl">
                    <div className="grid md:grid-cols-2">
                      <div
                        className={
                          fromLeft
                            ? "relative min-h-[220px]"
                            : "relative min-h-[220px] md:order-2"
                        }
                      >
                        <ServiceArtwork name={service.art} />
                      </div>
                      <div className="flex flex-col px-5 py-6 sm:px-6">
                       
                        <h3 className="mt-1 text-lg font-bold leading-snug text-ink">
                          {service.title}
                        </h3>
                        <p className="mt-3 text-sm leading-6 text-ink/80">{service.text}</p>
                        <ul className="mt-4 space-y-2 text-sm leading-6 text-copy-blue">
                          {service.points.map((point) => (
                            <li key={point} className="flex gap-2">
                              <span
                                className={fromLeft ? "mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-heading" : "mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-red"}
                                aria-hidden
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </article>
                </Reveal>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
