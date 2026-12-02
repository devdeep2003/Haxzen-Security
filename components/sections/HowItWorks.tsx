import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const steps = [
  {
    number: "01",
    title: "Request",
    description:
      "Submit your initial security assessment request via our secure portal to begin the evaluation process.",
    detail:
      "Tell us which application, API, or network you want reviewed, the environment it runs in, and the outcome you need.",
    points: ["Named targets and environments", "Preferred window and timeline", "Written authorization to test"],
  },
  {
    number: "02",
    title: "Consultation",
    description:
      "Our experts conduct a deep-dive technical consultation to understand your specific infrastructure and goals.",
    detail:
      "We confirm what is in scope, how the test will be run, and which accounts or credentials are required before any testing starts.",
    points: ["Objectives and success criteria", "Rules of engagement", "Access and test accounts"],
  },
  {
    number: "03",
    title: "Assessment",
    description:
      "We execute meticulous manual penetration testing to identify and validate critical security vulnerabilities.",
    detail:
      "Testers work through the agreed scope by hand, then reproduce each issue so the report only includes findings that hold up.",
    points: ["Manual testing of the agreed scope", "Evidence for every finding", "Severity based on real impact"],
  },
  {
    number: "04",
    title: "Reporting",
    description:
      "Receive a comprehensive, professional report with remediation guidance and actionable defense strategies.",
    detail:
      "Each finding is written in plain language, with the evidence, the impact, and a practical fix your team can apply.",
    points: ["Clear severity and evidence", "Remediation steps for each issue", "Notes for a later retest"],
  },
];

/**
 * Four-step process from the Home page.
 * Cards stack vertically and alternate sides, matching the logo blue and magenta.
 */
export function HowItWorks() {
  return (
    <section className="py-16 md:py-20">
      <Container>
        <Reveal>
          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            How It Works
          </h2>
          <p className="mt-4 max-w-2xl text-[15px] leading-7 text-muted">
            Four steps from the first request to a report your team can act on.
            Every engagement stays inside the scope you approve.
          </p>
          <div className="mt-5 h-0.5 w-full bg-gradient-to-r from-accent-red to-heading" />
        </Reveal>

        <ol className="mt-12 flex flex-col gap-6">
          {steps.map((step, index) => {
            const fromLeft = index % 2 === 0;

            return (
              <li
                key={step.number}
                className={fromLeft ? "md:mr-[16%] lg:mr-[22%]" : "md:ml-[16%] lg:ml-[22%]"}
              >
                <Reveal from={fromLeft ? "left" : "right"} delay={index * 110}>
                  <article className="glass glass-lift overflow-hidden rounded-3xl">
                    <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-start sm:p-8">
                      <p
                        className={
                          fromLeft
                            ? "flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#0077ee] text-xl font-bold text-white"
                            : "flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#d4147a] text-xl font-bold text-white"
                        }
                      >
                        {step.number}
                      </p>
                      <div>
                        <h3 className="text-xl font-bold text-ink">{step.title}</h3>
                        <p className="mt-2 text-sm leading-6 text-copy-blue">{step.description}</p>
                        <p className="mt-2 text-sm leading-6 text-ink/80">{step.detail}</p>
                        <ul className="mt-4 grid gap-2 sm:grid-cols-3">
                          {step.points.map((point) => (
                            <li
                              key={point}
                              className="rounded-xl border border-white/15 bg-white/8 px-3 py-2 text-sm leading-5 text-ink"
                            >
                              {point}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
