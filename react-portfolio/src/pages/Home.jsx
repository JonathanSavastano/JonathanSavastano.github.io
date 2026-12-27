import { Link } from 'react-router-dom';
import Clock from '../components/Clock';
import IssueKey from '../components/IssueKey';
import { projects, projectPath } from '../data/projects';
import useTitle from '../useTitle';
import './Home.css';

// Each entry is one column of the board; a column can stack several groups
const columns = [
  [{ id: 'sites', title: 'Websites and apps' }],
  [{ id: 'games', title: 'Games and 3D' }],
  [{ id: 'devops', title: 'DevOps' }, { id: 'tools', title: 'Tools to try' }],
];

function BoardGroup({ id, title }) {
  const cards = projects.filter((p) => p.column === id);
  return (
    <section className="board-column" aria-labelledby={`col-${id}`}>
      <h2 id={`col-${id}`}>
        {title} <span className="count">{cards.length}</span>
      </h2>
      <ul>
        {cards.map((p) => (
          <li key={p.key}>
            <Link to={projectPath(p)} className="card">
              {p.thumb && <img src={p.thumb} alt="" loading="lazy" width="320" height="180" />}
              <span className="card-title">{p.title}</span>
              {p.tech.length > 0 && <span className="card-tech">{p.tech.join(', ')}</span>}
              <IssueKey project={p} />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Home() {
  useTitle();
  return (
    <div className="page home">
      <header className="intro">
        <div>
          <h1>Jonathan Savastano</h1>
          <p className="lede">
            Versatile programmer with a strong foundation in software development and a passion for
            game design and web development. Eager to contribute technical prowess to diverse
            projects, with a focus on creating immersive gaming and web experiences that blend
            creativity with technical excellence.
          </p>
          <Link to="/contact" className="btn primary">Get in touch</Link>
        </div>
        <Clock />
      </header>

      <div className="board">
        {columns.map((groups) => (
          <div key={groups[0].id} className="board-stack">
            {groups.map((group) => <BoardGroup key={group.id} {...group} />)}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
