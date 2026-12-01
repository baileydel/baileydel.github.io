import { GITHUB_USER, languageColors, projects } from '../data/projects'
import { ArrowUpRight } from './Icons'
import Reveal from './Reveal'
import './GithubSection.css'

function RepoCard({ project }) {
  const url = `https://github.com/${GITHUB_USER}/${project.repo}`
  return (
    <li className="repo">
      <a href={url}>
        <p className="repo-kind">{project.kind}</p>
        <h3 className="display">
          {project.name} <ArrowUpRight size={18} />
        </h3>
        <p className="repo-blurb">{project.blurb}</p>
        <ul className="tags">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <p className="repo-foot">
          <span>
            <i style={{ background: languageColors[project.language] }} />
            {project.language}
          </span>
        </p>
      </a>
    </li>
  )
}

function GithubSection() {
  return (
    <section className="section github" id="github">
      <div className="wrap">
        <div className="section-head">
          <Reveal as="h2" className="display h2">
            The code I can show you.
          </Reveal>
          <Reveal as="p" className="lede">
            Most of what I make starts as something I wanted for myself: a planner for my own
            assignments, a bot to keep a task channel tidy, a tool to clear duplicate files out of my
            backups. All of these are public.
          </Reveal>
        </div>

        <ul className="repo-grid">
          {projects.map((project) => (
            <RepoCard key={project.repo} project={project} />
          ))}
        </ul>
      </div>
    </section>
  )
}

export default GithubSection
