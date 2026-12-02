"use client";

import { memo, useCallback } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  Github,
  ExternalLink,
  Globe,
  Star,
  Code,
  Palette,
  Download,
} from "lucide-react";

interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  links: {
    live?: string;
    website?: string;
    github?: string;
    github2?: string;
    github3?: string;
    npm?: string;
    behance?: string;
    playstore?: string;
  };
  image: string;
  featured: boolean;
}

interface ProjectCardProps {
  project: Project;
  index: number;
}

function ProjectCard({ project, index }: ProjectCardProps) {
  const router = useRouter();

  const handleClick = useCallback(() => {
    router.push(`/project/${project.id}`);
  }, [router, project.id]);

  return (
    <div
      key={project.id}
      className={`group relative ${
        project.featured
          ? "featured-project bg-white dark:bg-gray-800 border-l-4 border-l-purple-500 border border-gray-100 dark:border-gray-700 shadow-xl hover:shadow-[0_20px_50px_rgba(139,92,246,0.15)] dark:hover:shadow-[0_20px_50px_rgba(139,92,246,0.3)]"
          : "bg-white dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700/50 shadow-lg dark:shadow-none"
      } rounded-2xl p-6 hover:shadow-2xl cursor-pointer overflow-hidden hover:scale-[1.02]`}
      onClick={handleClick}
      style={{
        // Animate only what changes on hover; "all" plus a live blur made the page lag.
        transition:
          "scale 0.5s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      {/* Project Image */}
      <div
        className={`relative ${
          project.featured ? "h-44" : "h-40"
        } mb-4 rounded-xl overflow-hidden ${
          project.featured ? "shadow-xl" : ""
        }`}
      >
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority={index < 3} // Only prioritize first 3 images (above fold)
          fetchPriority={index === 0 ? "high" : "auto"} // LCP optimization for first image
          quality={80} // Reduced from 85 for better performance
          loading={index < 3 ? "eager" : "lazy"}
          placeholder="blur"
          blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R+Kic6LzlpFXtbqBXAq8aMAdDSAAwKLJ7fFnEWLXZMI2L/AFLFBhVhC4TQrBFIjY/U4DnZ+Ue4jtGhz+nJ3/8Aed+g=="
        />
        {project.featured && (
          <>
            <div className="absolute top-3 left-3 bg-purple-600 text-white px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-md">
              <Star size={12} fill="currentColor" />
              Featured
            </div>
          </>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out"></div>
      </div>

      {/* Project Content */}
      <div className="relative z-10">
        <h4
          className={`${
            project.featured ? "text-xl" : "text-lg"
          } font-bold mb-2 ${
            project.featured
              ? "text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400"
              : "text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400"
          } transition-all duration-300 ease-out`}
        >
          {project.title}
        </h4>
        <p
          className={`text-gray-700 dark:text-gray-300 mb-4 text-sm ${
            project.featured ? "line-clamp-3" : "line-clamp-2"
          }`}
        >
          {project.description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tech.map((tech, techIndex) => (
            <span
              key={tech}
              className={`px-2.5 py-1 text-xs font-medium rounded-md ${
                project.featured
                  ? "bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-700/50"
                  : "bg-gray-100 dark:bg-gray-700/50 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-600/50"
              } hover:scale-[1.02] transition-transform duration-200`}
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Project Links */}
        {project.links && (
          <div className="flex flex-wrap gap-2">
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 px-3 py-2 text-xs font-medium rounded-lg transition-all duration-300 ease-out hover:scale-[1.02] active:scale-[0.98] bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg hover:shadow-xl hover:from-purple-700 hover:to-blue-700"
                onClick={(e) => e.stopPropagation()}
              >
                <Globe size={12} />
                Live Site
              </a>
            )}
            {project.links.website && (
              <a
                href={project.links.website}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-1 px-3 py-2 text-xs font-medium rounded-lg transition-all duration-300 ease-out hover:scale-[1.02] active:scale-[0.98] ${
                  project.featured
                    ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg hover:shadow-xl hover:from-purple-700 hover:to-blue-700"
                    : "bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:shadow-lg"
                }`}
                onClick={(e) => e.stopPropagation()}
              >
                <ExternalLink size={12} />
                Demo
              </a>
            )}
            {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-1 px-3 py-2 text-xs font-medium rounded-lg transition-all duration-300 ease-out hover:scale-[1.02] active:scale-[0.98] ${
                project.featured
                  ? "bg-gray-100 dark:bg-black/30 border-2 border-purple-400/50 text-gray-700 dark:text-gray-300 hover:border-purple-500 hover:shadow-lg"
                  : "bg-gray-100 dark:bg-gray-700/50 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:shadow-lg"
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <Github size={12} />
              {project.links.github2 ? "Frontend" : "Code"}
            </a>
          )}
          {project.links.github2 && (
            <a
              href={project.links.github2}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-1 px-2 py-2 text-xs font-medium rounded-lg transition-all duration-300 ease-out hover:scale-[1.02] active:scale-[0.98] ${
                project.featured
                  ? "bg-gray-100 dark:bg-black/30 border border-purple-400/50 text-gray-700 dark:text-gray-300 hover:border-purple-500"
                  : "bg-gray-100 dark:bg-gray-700/50 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300"
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <Github size={12} />
              {project.links.github3 ? "API" : "Server"}
            </a>
          )}
          {project.links.npm && (
            <a
              href={project.links.npm}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-1 px-2 py-2 text-xs font-medium rounded-lg transition-all duration-300 ease-out hover:scale-[1.02] active:scale-[0.98] ${
                project.featured
                  ? "bg-red-500/30 text-red-700 dark:text-red-300 border border-red-400/50 hover:bg-red-500/40"
                  : "bg-red-500/20 text-red-700 dark:text-red-300"
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <Code size={12} />
              NPM
            </a>
          )}
          {project.links.behance && (
            <a
              href={project.links.behance}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-1 px-2 py-2 text-xs font-medium rounded-lg transition-all hover:scale-[1.02] active:scale-[0.98] ${
                project.featured
                  ? "bg-blue-500/30 text-blue-700 dark:text-blue-300 border border-blue-400/50 hover:bg-blue-500/40"
                  : "bg-blue-500/20 text-blue-700 dark:text-blue-300"
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <Palette size={12} />
              Design
            </a>
          )}
            {project.links.playstore && (
              <a
                href={project.links.playstore}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-1 px-2 py-2 text-xs font-medium rounded-lg transition-all hover:scale-[1.02] active:scale-[0.98] ${
                  project.featured
                    ? "bg-green-500/30 text-green-700 dark:text-green-300 border border-green-400/50 hover:bg-green-500/40"
                    : "bg-green-500/20 text-green-700 dark:text-green-300"
                }`}
                onClick={(e) => e.stopPropagation()}
              >
                <Download size={12} />
                App
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default memo(ProjectCard);
