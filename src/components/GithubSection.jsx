import useGithubRepos from '../hooks/useGithubRepos'
import { GITHUB_USER, languageColors, projects } from '../data/projects'
import { ArrowUpRight, GithubIcon, StarIcon } from './Icons'
import Reveal from './Reveal'
import './GithubSection.css'

const monthYear = new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric' })

function RepoCard({ project, live }) {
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
          {live?.stargazers_count > 0 && (
            <span>
              <StarIcon size={12} /> {live.stargazers_count}
            </span>
          )}
          {live?.pushed_at && <span>Updated {monthYear.format(new Date(live.pushed_at))}</span>}
        </p>
      </a>
    </li>
  )
}

function GithubSection() {
  const repos = useGithubRepos(GITHUB_USER)

  return (
    <section className="section github" id="github">
      <div className="wrap">
        <div className="github-head">
          <div className="section-head">
            <Reveal as="h2" className="display h2">
              The code I can show you.
            </Reveal>
            <Reveal as="p" className="lede">
              Most of what I make starts as something I wanted for myself: a planner for my own
              assignments, a bot to keep a task channel tidy, a tool to clear duplicate files out of
              my backups. All of these are public.
            </Reveal>
          </div>
          <Reveal>
            <a className="github-profile" href={`https://github.com/${GITHUB_USER}`}>
              <img
                src={`https://github.com/${GITHUB_USER}.png?size=120`}
                width="48"
                height="48"
                alt=""
                loading="lazy"
              />
              <span>
                <strong>
                  <GithubIcon size={16} /> {GITHUB_USER}
                </strong>
                <small>See everything on GitHub</small>
              </span>
              <ArrowUpRight />
            </a>
          </Reveal>
        </div>

        <ul className="repo-grid">
          {projects.map((project) => (
            <RepoCard key={project.repo} project={project} live={repos[project.repo]} />
          ))}
        </ul>
      </div>
    </section>
  )
}

export default GithubSection
