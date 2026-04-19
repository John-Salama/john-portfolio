import { notFound } from "next/navigation";
import {
  getProject,
  getProjectImages,
  getAllProjectIds,
} from "../../lib/projectData";
import ProjectHeader from "../components/ProjectHeader";
import ProjectGallery from "../components/ProjectGallery";
import ProjectLinks from "../components/ProjectLinks";
import ProjectSummary from "../components/ProjectSummary";
import ProjectSidebar from "../components/ProjectSidebar";

interface ProjectPageProps {
  params: Promise<{ id: string }>;
}

// Generate static params for all projects (ISR)
export async function generateStaticParams() {
  const projectIds = await getAllProjectIds();
  return projectIds.map((id) => ({
    id: id,
  }));
}

// Generate metadata for SEO
export async function generateMetadata({ params }: ProjectPageProps) {
  const { id } = await params;
  const project = await getProject(id);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} - John Salama Portfolio`,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: [
        {
          url: project.image,
          width: 1200,
          height: 630,
          alt: project.title,
        },
      ],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { id } = await params;

  // Fetch project data server-side
  const project = await getProject(id);

  if (!project) {
    notFound();
  }

  // Fetch project images server-side
  const projectImages = await getProjectImages(project);

  // Check available content dynamically
  const hasLinks = project.links && Object.values(project.links).some(Boolean);
  const hasSummary = !!project.summary;
  const hasTestAccounts = !!project.testAccounts;

  // Count info cards: summary + testAccounts + technologies (always present)
  const infoCardCount = (hasSummary ? 1 : 0) + (hasTestAccounts ? 1 : 0) + 1;

  // Adaptive grid: columns adjust based on how many cards exist
  const infoGridClass =
    infoCardCount === 1
      ? "grid-cols-1 max-w-2xl mx-auto w-full"
      : infoCardCount === 2
        ? "grid-cols-1 md:grid-cols-2"
        : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";

  return (
    <div className="min-h-screen bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-12">
        <ProjectHeader project={project} />

        <ProjectGallery project={project} projectImages={projectImages} />

        <div className="mt-8 sm:mt-12 space-y-8 sm:space-y-12">
          {/* Project Links - always full width */}
          {hasLinks && <ProjectLinks project={project} />}

          {/* Info cards grid - adapts columns to card count */}
          <div className={`grid ${infoGridClass} gap-6 sm:gap-8 items-start`}>
            <ProjectSummary project={project} />
            <ProjectSidebar project={project} />
          </div>
        </div>
      </div>
    </div>
  );
}
