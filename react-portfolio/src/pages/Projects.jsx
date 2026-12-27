import { Link, useParams } from 'react-router-dom';
import Calculator from '../components/Calculator';
import Icon from '../components/Icon';
import IssueKey from '../components/IssueKey';
import { areas, isExternal, projects, projectPath } from '../data/projects';
import useTitle from '../useTitle';
import NotFound from './NotFound';
import './Projects.css';

function ProjectDetail({ project }) {
  const { links = [], images = [], reflection = [], tech, video, embed, thumb } = project;
  const showThumb = thumb && !video && !images.length;

  return (
    <article className="detail">
      <Link to={areas[project.area].path} className="back">
        <Icon name="back" size={16} /> {areas[project.area].title}
      </Link>
      <IssueKey project={project} />
      <h1>{project.title}</h1>

      {links.length > 0 && (
        <div className="actions">
          {links.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              className={i === 0 ? 'btn primary' : 'btn'}
              {...(isExternal(link.href) && { target: '_blank', rel: 'noopener noreferrer' })}
            >
              {link.label}
              {isExternal(link.href) && <Icon name="external" size={16} />}
            </a>
          ))}
        </div>
      )}

      {embed === 'calculator' && <Calculator />}
      {video && (
        <video key={video} controls preload="none" poster={thumb} className="media">
          <source src={video} type="video/mp4" />
          Your browser does not support this video tag.
        </video>
      )}
      {showThumb && <img src={thumb} alt={project.thumbAlt ?? `Screenshot of ${project.title}`} className="media" />}
      {images.length > 0 && (
        <div className="gallery">
          {images.map((img) => (
            <a key={img.src} href={img.src} target="_blank" rel="noopener noreferrer">
              <img src={img.src} alt={img.alt} />
            </a>
          ))}
        </div>
      )}

      <div className="detail-body">
        <div className="prose">
          <h2>Description</h2>
          {project.description.map((p) => <p key={p}>{p}</p>)}
          {reflection.length > 0 && (
            <>
              <h2>Looking back</h2>
              {reflection.map((p) => <p key={p}>{p}</p>)}
            </>
          )}
        </div>
        <dl className="facts">
          <div>
            <dt>Type</dt>
            <dd>{project.kind}</dd>
          </div>
          {tech.length > 0 && (
            <div>
              <dt>Built with</dt>
              {tech.map((t) => <dd key={t}>{t}</dd>)}
            </div>
          )}
        </dl>
      </div>
    </article>
  );
}

function Projects({ area }) {
  const { slug } = useParams();
  const list = projects.filter((p) => p.area === area);
  // Wide screens show the first project next to the list; phones show just the list.
  const selected = slug ? list.find((p) => p.slug === slug) : list[0];
  useTitle(slug ? selected?.title ?? 'Page not found' : areas[area].title);

  if (!selected) return <NotFound />;

  return (
    <div className={`split${slug ? ' has-selection' : ''}`}>
      <section className="issue-list" aria-label={`${areas[area].title} projects`}>
        <h2>
          {areas[area].title} <span className="count">{list.length}</span>
        </h2>
        <ul>
          {list.map((p) => (
            <li key={p.key}>
              <Link to={projectPath(p)} className={p === selected ? 'selected' : undefined} aria-current={p.slug === slug ? 'page' : undefined}>
                <span className="issue-title">{p.title}</span>
                <span className="issue-row">
                  <IssueKey project={p} />
                  <span>{p.kind}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <ProjectDetail key={selected.key} project={selected} />
    </div>
  );
}

export default Projects;
