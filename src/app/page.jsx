import { data } from '@/data/content';
import DateText from '@/components/DateText';
import Hero from '@/components/Hero';
import Section from '@/components/Section';
import TimelineItem from '@/components/TimelineItem';
import ProjectsSection from '@/components/ProjectsSection';
import HackathonCard from '@/components/HackathonCard';
import SkillBadge from '@/components/SkillBadge';
import PublicationCard from '@/components/PublicationCard';
import { GitHubIcon, LinkedInIcon, MailIcon } from '@/components/Icons';

const skillGroups = [
  { key: 'languages', label: 'Languages' },
  { key: 'ml', label: 'ML & Data' },
  { key: 'tools', label: 'Tools & Platforms' },
];

function Timeline({ items }) {
  return (
    <div>
      {items.map((item) => (
        <TimelineItem key={`${item.institution || item.company}-${item.role}`} item={item} />
      ))}
    </div>
  );
}

export default function Home() {
  const { personal } = data;

  return (
    <main id="main" tabIndex={-1} className="min-h-screen pb-16 focus-visible:outline-none md:pb-24">
      <Hero data={personal} roles={data.projectRoles} />

      <div className="shell flex flex-col gap-14 md:gap-20 md:pt-12">
        <Section id="experience" title="Work Experience">
          <Timeline items={data.experience} />
        </Section>

        <Section id="research" title="Research">
          <Timeline items={data.research} />
        </Section>

        <Section id="education" title="Education">
          <ul className="grid grid-cols-1 gap-x-10 gap-y-6 md:grid-cols-2">
            {data.education.map((edu) => (
              <li key={edu.degree} className="flex min-w-0 flex-col border-t border-line pt-4">
                <h3 className="font-display text-lg font-bold">{edu.degree}</h3>
                <p className="mt-1 text-[0.9375rem] font-semibold text-accent">{edu.institution}</p>
                <p className="mb-2 mt-1 grow text-[0.9375rem] text-muted">{edu.specialization}</p>
                <p>
                  <DateText>{edu.date}</DateText>
                </p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="teaching" title="Teaching">
          <Timeline items={data.teaching} />
        </Section>

        <Section id="projects" title="Projects">
          <ProjectsSection projects={data.projects} roles={data.projectRoles} githubUrl={personal.github} />
        </Section>

        <Section id="hackathons" title="Hackathons">
          <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
            {data.hackathons.map((hackathon) => (
              <li key={hackathon.name} className="min-w-0">
                <HackathonCard hackathon={hackathon} />
              </li>
            ))}
          </ul>
        </Section>

        <Section id="publications" title="Publications">
          <ul className="grid grid-cols-1 gap-4 md:gap-6">
            {data.publications.map((pub) => (
              <li key={pub.url} className="min-w-0">
                <PublicationCard pub={pub} />
              </li>
            ))}
          </ul>
        </Section>

        <Section id="skills" title="Technical Skills">
          <div className="space-y-6">
            {skillGroups.map(({ key, label }) => (
              <div key={key} className="gap-6 md:grid md:grid-cols-[11rem_1fr] md:items-baseline">
                <h3 className="mb-3 text-sm font-semibold text-accent md:mb-0">{label}</h3>
                <ul className="flex flex-wrap gap-2">
                  {data.skills[key].map((skill) => (
                    <SkillBadge key={skill} skill={skill} />
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="contact" title="Contact">
          <div className="border border-line bg-surface px-6 py-10 text-center md:px-10">
            <h3 className="mb-3 font-display text-3xl font-bold">Get in touch</h3>
            <p className="mx-auto mb-6 max-w-[46ch] leading-relaxed text-muted">
              I&rsquo;m always glad to talk about software engineering, machine learning and quantitative research.
            </p>
            <a href={`mailto:${personal.email}`} className="btn btn-primary px-8">
              <MailIcon />
              Get in touch
            </a>
            <p className="mt-4">
              <a
                href={`mailto:${personal.email}`}
                className="inline-flex min-h-11 items-center break-all font-mono text-base text-ink underline decoration-accent/50 hover:text-accent"
              >
                {personal.email}
              </a>
            </p>
            <p className="text-sm text-muted">{personal.location}</p>
            <ul className="mt-4 flex flex-wrap justify-center gap-3">
              <li>
                <a href={personal.github} target="_blank" rel="noreferrer" className="btn btn-secondary">
                  <GitHubIcon />
                  GitHub
                </a>
              </li>
              <li>
                <a href={personal.linkedin} target="_blank" rel="noreferrer" className="btn btn-secondary">
                  <LinkedInIcon />
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </Section>
      </div>
    </main>
  );
}
