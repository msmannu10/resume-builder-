import { CalendarDays, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { useSelector } from 'react-redux';

const labels = {
  personal: 'Summary',
  experience: 'Experience',
  education: 'Education',
  skills: 'Skills',
  projects: 'Projects',
};

const lines = (text) => text?.split('\n').filter(Boolean) ?? [];

function ContactRow({ personal, compact = false }) {
  const items = [
    [Mail, personal.email],
    [Phone, personal.phone],
    [MapPin, personal.location],
    [ExternalLink, personal.website],
  ].filter(([, value]) => value);

  return (
    <div className={`flex flex-wrap ${compact ? 'justify-start' : 'justify-center'} gap-x-5 gap-y-2 text-[13px] text-slate-600`}>
      {items.map(([Icon, value]) => (
        <span key={value} className="inline-flex items-center gap-1.5">
          <Icon size={14} /> {value}
        </span>
      ))}
    </div>
  );
}

function SectionTitle({ children, template }) {
  const styles = {
    modern: 'border-b-2 border-blue-600 pb-2 text-blue-700',
    ats: 'border-b border-slate-900 pb-1 text-slate-950',
    executive: 'text-amber-700',
  };
  return <h3 className={`mb-4 text-[15px] font-extrabold uppercase tracking-wide ${styles[template]}`}>{children}</h3>;
}

function PersonalSection({ resume, template }) {
  return (
    <section>
      <SectionTitle template={template}>{labels.personal}</SectionTitle>
      <p className="text-[14px] leading-6 text-slate-700">{resume.personal.summary}</p>
    </section>
  );
}

function ExperienceSection({ resume, template }) {
  return (
    <section>
      <SectionTitle template={template}>{labels.experience}</SectionTitle>
      <div className="space-y-5">
        {resume.experience.map((item) => (
          <div key={item.id} className={template === 'modern' ? 'border-l-2 border-blue-200 pl-5' : ''}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[16px] font-extrabold text-slate-950">{item.role}</p>
                <p className="text-[14px] font-bold text-blue-700">{item.company}</p>
                {item.location && <p className="text-[12px] text-slate-500">{item.location}</p>}
              </div>
              <p className="inline-flex shrink-0 items-center gap-1.5 text-[12px] text-slate-600">
                <CalendarDays size={13} /> {item.start} - {item.end}
              </p>
            </div>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-[13px] leading-6 text-slate-700">
              {lines(item.description).map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function EducationSection({ resume, template }) {
  return (
    <section>
      <SectionTitle template={template}>{labels.education}</SectionTitle>
      <div className="space-y-4">
        {resume.education.map((item) => (
          <div key={item.id}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[15px] font-extrabold text-slate-950">{item.degree}</p>
                <p className="text-[14px] font-bold text-blue-700">{item.school}</p>
                <p className="text-[12px] text-slate-500">{item.location}</p>
              </div>
              <p className="inline-flex shrink-0 items-center gap-1.5 text-[12px] text-slate-600">
                <CalendarDays size={13} /> {item.start} - {item.end}
              </p>
            </div>
            {item.details && <p className="mt-2 text-[13px] leading-6 text-slate-700">{item.details}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}

function SkillsSection({ resume, template }) {
  const ats = template === 'ats';
  return (
    <section>
      <SectionTitle template={template}>{labels.skills}</SectionTitle>
      {ats ? (
        <p className="text-[13px] leading-6 text-slate-700">{resume.skills.map((skill) => `${skill.name} (${skill.level})`).join(', ')}</p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {resume.skills.map((skill) => (
            <span key={skill.id} className="rounded-lg bg-slate-100 px-3 py-1.5 text-[12px] font-bold text-slate-700">
              {skill.name}
            </span>
          ))}
        </div>
      )}
    </section>
  );
}

function ProjectsSection({ resume, template }) {
  return (
    <section>
      <SectionTitle template={template}>{labels.projects}</SectionTitle>
      <div className="space-y-4">
        {resume.projects.map((item) => (
          <div key={item.id}>
            <div className="flex items-start justify-between gap-4">
              <p className="text-[15px] font-extrabold text-slate-950">{item.name}</p>
              {item.link && <p className="text-[12px] font-semibold text-blue-700">{item.link}</p>}
            </div>
            <p className="mt-1 text-[12px] font-bold text-slate-500">{item.tech}</p>
            <p className="mt-2 text-[13px] leading-6 text-slate-700">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const renderers = {
  personal: PersonalSection,
  experience: ExperienceSection,
  education: EducationSection,
  skills: SkillsSection,
  projects: ProjectsSection,
};

function Header({ resume, template }) {
  const personal = resume.personal;

  if (template === 'executive') {
    return (
      <header className="mb-8 grid grid-cols-[1fr_220px] gap-8 border-b-4 border-slate-950 pb-6">
        <div>
          <h1 className="text-[42px] font-extrabold leading-tight text-slate-950">{personal.fullName}</h1>
          <p className="mt-1 text-[18px] font-bold text-amber-700">{personal.role}</p>
        </div>
        <ContactRow personal={personal} compact />
      </header>
    );
  }

  return (
    <header className={`mb-7 text-center ${template === 'ats' ? 'border-b border-slate-900 pb-5' : 'border-b-2 border-blue-600 pb-6'}`}>
      <h1 className="text-[42px] font-extrabold leading-tight text-slate-950">{personal.fullName}</h1>
      <p className="mt-2 text-[20px] font-bold text-blue-700">{personal.role}</p>
      <div className="mt-4">
        <ContactRow personal={personal} />
      </div>
      {personal.linkedin && <p className="mt-2 text-[12px] font-semibold text-slate-500">{personal.linkedin}</p>}
    </header>
  );
}

export default function ResumePreview() {
  const { resume, sections, template } = useSelector((state) => state.resume);
  const paperClass =
    template === 'ats'
      ? 'bg-white p-[54px] font-resume text-slate-950'
      : template === 'executive'
        ? 'bg-[#fffdf8] p-[56px] font-resume text-slate-950'
        : 'bg-white p-[56px] font-resume text-slate-950';

  return (
    <article id="resume-preview" className={`resume-paper shadow-premium ${paperClass}`}>
      <Header resume={resume} template={template} />
      <div className="space-y-7">
        {sections.map((section) => {
          const Component = renderers[section];
          return <Component key={section} resume={resume} template={template} />;
        })}
      </div>
    </article>
  );
}
