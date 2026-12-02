import { memo } from "react";
import {
  Brain,
  Code2,
  Database,
  Smartphone,
  Server,
  Wrench,
  Palette,
} from "lucide-react";

const skillsData = [
  {
    category: "Frontend Development",
    icon: Code2,
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-500/20",
    textColor: "text-blue-700 dark:text-blue-300",
    skills: [
      "Next.js",
      "React.js",
      "Redux",
      "TypeScript",
      "Tailwind CSS",
      "React Query",
      "Zustand",
    ],
  },
  {
    category: "Backend Development",
    icon: Server,
    color: "from-green-500 to-emerald-500",
    bgColor: "bg-green-500/20",
    textColor: "text-green-700 dark:text-green-300",
    skills: [
      "Node.js",
      "Express.js",
      "NestJS",
      "Python",
      "FastAPI",
      "Flask",
      "REST API",
      "Socket.io",
      "JWT",
      "OAuth",
    ],
  },
  {
    category: "AI & LLM",
    icon: Brain,
    color: "from-fuchsia-500 to-purple-500",
    bgColor: "bg-fuchsia-500/20",
    textColor: "text-fuchsia-700 dark:text-fuchsia-300",
    skills: [
      "LangChain",
      "LangGraph",
      "RAG",
      "Multi-agent systems",
      "MCP",
      "Gemini",
    ],
  },
  {
    category: "Database & Storage",
    icon: Database,
    color: "from-purple-500 to-pink-500",
    bgColor: "bg-purple-500/20",
    textColor: "text-purple-700 dark:text-purple-300",
    skills: ["MongoDB", "MySQL", "PostgreSQL", "Redis", "Firebase"],
  },
  {
    category: "Mobile Development",
    icon: Smartphone,
    color: "from-orange-500 to-red-500",
    bgColor: "bg-orange-500/20",
    textColor: "text-orange-700 dark:text-orange-300",
    skills: ["React Native", "Expo", "Android", "iOS"],
  },
  {
    category: "Cloud & DevOps",
    icon: Wrench,
    color: "from-slate-500 to-gray-600",
    bgColor: "bg-slate-500/20",
    textColor: "text-slate-700 dark:text-slate-300",
    skills: ["Google Cloud", "Docker", "Caddy", "Nginx", "Linux", "Git"],
  },
];

const SkillCategory = memo(
  ({ category }: { category: (typeof skillsData)[number] }) => {
    const Icon = category.icon;
    return (
      <div className="bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700/50 rounded-xl p-4 hover:bg-gray-100 dark:hover:bg-gray-800 hover:border-gray-300 dark:hover:border-gray-600 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-500 ease-out shadow-sm">
        <div className="flex items-center mb-3">
          <div
            className={`w-8 h-8 bg-gradient-to-r ${category.color} rounded-lg flex items-center justify-center mr-3 shadow-lg group-hover:shadow-xl transition-shadow duration-500`}
          >
            <Icon size={18} className="text-white" />
          </div>
          <h4 className="font-semibold text-base text-gray-900 dark:text-white">
            {category.category}
          </h4>
        </div>
        <div className="flex flex-wrap gap-2">
          {category.skills.map((skill) => (
            <span
              key={skill}
              className={`px-3 py-1.5 text-xs rounded-full font-medium ${category.bgColor} ${category.textColor} transition-all duration-400 ease-out hover:scale-[1.02] hover:shadow-sm`}
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    );
  },
);

SkillCategory.displayName = "SkillCategory";

function SkillsSection() {
  return (
    <div className="mb-6 lg:mb-8">
      <h3 className="text-lg lg:text-xl font-bold mb-4 lg:mb-6 bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
        Skills & Technologies
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {skillsData.map((category) => (
          <SkillCategory key={category.category} category={category} />
        ))}
      </div>
    </div>
  );
}

export default memo(SkillsSection);
