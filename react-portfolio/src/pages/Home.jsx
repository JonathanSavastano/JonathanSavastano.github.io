import { Link } from 'react-router-dom';
import Clock from '../components/Clock';
import IssueKey from '../components/IssueKey';
import { projects, projectPath } from '../data/projects';
import useTitle from '../useTitle';
import './Home.css';

const columns = [
  { id: 'sites', title: 'Websites and apps' },
  { id: 'games', title: 'Games and 3D' },
  { id: 'tools', title: 'Tools to try' },
];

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
        {columns.map((col) => {
          const cards = projects.filter((p) => p.column === col.id);
          return (
            <section key={col.id} className="board-column" aria-labelledby={`col-${col.id}`}>
              <h2 id={`col-${col.id}`}>
                {col.title} <span className="count">{cards.length}</span>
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
        })}
      </div>
    </div>
  );
}

export default Home;
