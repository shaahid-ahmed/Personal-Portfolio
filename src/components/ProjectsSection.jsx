"use client";

import FilterBar from '@/components/FilterBar';
import ProjectCard from '@/components/ProjectCard';
import { useGithubProjects } from '@/hooks/useGithubProjects';
import { setRole, useRoleSlug } from '@/hooks/useRoleFilter';

export default function ProjectsSection({ projects, roles, githubUrl }) {
  const allProjects = useGithubProjects(projects, githubUrl);
  const slug = useRoleSlug();
  const activeFilter = roles.find((role) => role.slug === slug)?.name ?? 'All';

  function setActiveFilter(name) {
    setRole(roles.find((role) => role.name === name)?.slug);
  }

  const visible =
    activeFilter === 'All'
      ? allProjects
      : allProjects.filter((project) => project.roles.includes(activeFilter));

  return (
    <>
      <FilterBar
        options={['All', ...roles.map((role) => role.name)]}
        activeFilter={activeFilter}
        setActiveFilter={setActiveFilter}
      />
      <p role="status" className="mb-4 mt-3 text-sm text-muted">
        Showing {visible.length} of {allProjects.length} projects
      </p>
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
        {visible.map((project) => (
          <li key={project.id} className="min-w-0">
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </>
  );
}
