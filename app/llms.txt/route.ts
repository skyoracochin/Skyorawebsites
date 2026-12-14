import { addressOneLine, aviationCourses, itCourses, site } from "@/content/site";
import type { Course } from "@/content/site/types";
import { absoluteUrl } from "@/lib/utils";

/**
 * /llms.txt — a plain-text summary of Skyora for AI assistants and AI search
 * (the llms.txt convention: a title, a one-paragraph summary, then sections of
 * links with one-line descriptions).
 *
 * Generated from the same content modules the pages render, so it can never
 * drift from the site. Only confirmed facts: durations the site has not
 * confirmed are left out, as on the course pages.
 */

const hasDuration = (c: Course) => !c.duration.startsWith("TODO");

function courseLine(c: Course) {
  const facts = [hasDuration(c) ? c.duration : null, c.certification].filter(Boolean).join("; ");
  return `- [${c.title}](${absoluteUrl(`/courses/${c.slug}`)}): ${c.shortDescription} (${facts})`;
}

export function GET() {
  const body = `# ${site.name}

> ${site.name} (Skyora) is an aviation and IT training institute in Kochi, Kerala, India. It has two schools under one roof: the Skyora School of Aviation (cabin crew, ground staff and airport operations, airport management and cargo, airline security) and the Skyora School of Coding (data science, AI and machine learning, data analytics, full stack web development, and Flutter mobile app development). Training is mentor-led and practical, with mock interviews and a placement cell. IT courses carry a STED Council certificate; aviation courses carry the Professional Aviation Academy Certificate.

- Location: ${addressOneLine}
- Phone and WhatsApp: ${site.phone.display}
- Email: ${site.email}
- Areas served: ${site.areaServed.join(", ")}

## Skyora School of Aviation

- [Aviation overview](${absoluteUrl("/aviation")}): The aviation department, its training approach and careers.
${aviationCourses.map(courseLine).join("\n")}

## Skyora School of Coding (IT & Software)

- [IT overview](${absoluteUrl("/it")}): The IT department, its programmes and the stack each one teaches.
${itCourses.map(courseLine).join("\n")}

## Admissions and contact

- [All courses](${absoluteUrl("/courses")}): Every programme in both schools.
- [Admissions](${absoluteUrl("/admissions")}): How to join a batch, from enquiry to seat.
- [Apply](${absoluteUrl("/admissions/apply")}): Application and enquiry form.
- [Contact](${absoluteUrl("/contact")}): Call, WhatsApp, email or visit the Kochi centre.
- [Kochi](${absoluteUrl("/locations/kochi")}): Why train in Kochi, and where the centre is.

## About

- [About Skyora](${absoluteUrl("/about")}): The institution's story, mission and vision.
- [Certifications](${absoluteUrl("/certifications")}): The certificates each course awards.
- [Placements](${absoluteUrl("/placements")}): Placement support and career opportunities.
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
