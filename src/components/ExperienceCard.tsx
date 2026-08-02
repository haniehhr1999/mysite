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


const ExperienceCard = ({
  experience,
}: ExperienceCardProps) => {

  const Icon = experience.icon;


  return (
    <div
      className="
        group
        bg-white
        rounded-2xl
        border
        border-gray-100
        p-6
        shadow-sm
        hover:shadow-xl
        hover:border-blue-200
        transition-all
        duration-300
        text-right
      "
      dir="rtl"
    >

      <div className="flex gap-5">

        {/* Icon */}
        <div
          className="
            flex-shrink-0
            w-16
            h-16
            rounded-2xl
            bg-blue-50
            flex
            items-center
            justify-center
            text-blue-600
            group-hover:bg-blue-100
            transition-colors
          "
        >
          <Icon className="w-8 h-8" />
        </div>


        {/* Content */}
        <div className="flex-1">

          <div
            className="
              flex
              items-center
              justify-between
              gap-3
              mb-2
            "
          >

            <h3
              className="
                text-xl
                font-bold
                text-gray-900
              "
            >
              {experience.title}
            </h3>


            <div
              className="
                flex
                items-center
                gap-1
                text-sm
                text-blue-600
                whitespace-nowrap
              "
            >
              <Calendar className="w-4 h-4" />

              {experience.date}
            </div>

          </div>


          <p
            className="
              text-blue-600
              font-medium
              mb-4
            "
          >
            {experience.company}
          </p>


          <p
            className="
              text-gray-600
              leading-8
              text-sm
              mb-5
            "
          >
            {experience.description}
          </p>


          {/* Skills */}
          <div
            className="
              flex
              flex-wrap
              gap-2
            "
          >
            {experience.skills.map((skill) => (
              <span
                key={skill}
                className="
                  px-3
                  py-1
                  rounded-full
                  bg-blue-50
                  text-blue-600
                  text-xs
                  font-medium
                "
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