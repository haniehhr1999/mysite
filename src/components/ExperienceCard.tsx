import { Calendar } from "lucide-react";

interface ExperienceCardProps {
  experience: {
    icon: React.ElementType;
    title: string;
    company: string;
    date: string;
    description: string;
    skills: string[];
  };
}

const ExperienceCard = ({ experience }: ExperienceCardProps) => {
  const Icon = experience.icon;

  return (
    <div className="group h-full rounded-[1.75rem] border border-border/70 bg-card/70 p-6 backdrop-blur-sm transition duration-500 hover:-translate-y-1 hover:border-accent-signal/40">
      <div className="flex gap-5">
        <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-accent-signal/10 text-accent-signal transition group-hover:bg-accent-signal/20">
          <Icon className="size-7" />
        </div>

        <div className="min-w-0 flex-1">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-xl font-bold text-foreground">{experience.title}</h3>
            <div className="inline-flex items-center gap-1 whitespace-nowrap text-sm text-accent-signal">
              <Calendar className="size-4" />
              {experience.date}
            </div>
          </div>

          <p className="mb-4 font-medium text-accent-signal">{experience.company}</p>

          <p className="mb-5 text-sm leading-8 text-muted-foreground">
            {experience.description}
          </p>

          <div className="flex flex-wrap gap-2">
            {experience.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-foreground/80"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExperienceCard;
