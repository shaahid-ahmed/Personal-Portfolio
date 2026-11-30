import { useState, useEffect } from 'react';

// "https://github.com/Owner/Repo" -> "owner/repo"
function repoKey(url) {
  return new URL(url).pathname.split('/').filter(Boolean).slice(0, 2).join('/').toLowerCase();
}

// Adds star counts and missing demo links from GitHub. The page is complete without them.
export function useGithubProjects(localProjects, profileUrl) {
  const [projects, setProjects] = useState(localProjects);

  useEffect(() => {
    const controller = new AbortController();
    const [username] = new URL(profileUrl).pathname.split('/').filter(Boolean);

    async function enrich() {
      try {
        const res = await fetch(`https://api.github.com/users/${username}/repos?per_page=100`, {
          signal: controller.signal,
        });
        if (!res.ok) return; // for example, the hourly rate limit
        const repos = await res.json();
        if (!Array.isArray(repos)) return;

        const byKey = new Map(repos.map((repo) => [repo.full_name.toLowerCase(), repo]));
        setProjects(
          localProjects.map((project) => {
            const repo = project.githubUrl && byKey.get(repoKey(project.githubUrl));
            if (!repo) return project;
            // A repository homepage counts as a demo only if it is a web address outside GitHub.
            const homepage = /^https?:\/\/(?!(www\.)?github\.com\/)/i.test(repo.homepage ?? '') ? repo.homepage : null;
            return {
              ...project,
              stars: repo.stargazers_count,
              liveUrl: project.liveUrl || homepage,
            };
          }),
        );
      } catch (error) {
        if (error.name !== 'AbortError') console.warn('GitHub data unavailable', error);
      }
    }

    enrich();
    return () => controller.abort();
  }, [localProjects, profileUrl]);

  return projects;
}
