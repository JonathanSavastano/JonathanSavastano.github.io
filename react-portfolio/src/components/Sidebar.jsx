import { Link, useLocation } from 'react-router-dom';
import { areas, contact, projects, projectPath } from '../data/projects';
import Icon from './Icon';

const tools = projects.filter((p) => p.column === 'tools');
const count = (area) => projects.filter((p) => p.area === area).length;

function Sidebar({ onNavigate }) {
  const path = useLocation().pathname.replace(/\/$/, '') || '/';
  const onTool = tools.some((t) => projectPath(t) === path);
  const inArea = (area) => path.startsWith(areas[area].path) && !onTool;

  const item = (to, icon, label, current, badge) => (
    <li key={to}>
      <Link to={to} aria-current={current ? 'page' : undefined} onClick={onNavigate}>
        <Icon name={icon} size={18} />
        <span>{label}</span>
        {badge && <span className="count">{badge}</span>}
      </Link>
    </li>
  );

  return (
    <nav id="sidebar" className="sidebar" aria-label="Main">
      <ul>
        {item('/', 'home', 'Home', path === '/')}
        {item('/contact', 'mail', 'Contact', path === '/contact')}
      </ul>
      <h2>Projects</h2>
      <ul>
        {item(areas.web.path, 'web', areas.web.title, inArea('web'), count('web'))}
        {item(areas.devops.path, 'devops', areas.devops.title, inArea('devops'), count('devops'))}
        {item(areas.game.path, 'game', areas.game.title, inArea('game'), count('game'))}
      </ul>
      <h2>Tools</h2>
      <ul>{tools.map((t) => item(projectPath(t), 'tool', t.title, projectPath(t) === path))}</ul>
      <ul className="sidebar-foot">
        <li>
          <a href={contact.github} target="_blank" rel="noopener noreferrer">
            <Icon name="external" size={18} />
            <span>GitHub</span>
          </a>
        </li>
        <li>
          <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
            <Icon name="external" size={18} />
            <span>LinkedIn</span>
          </a>
        </li>
      </ul>
    </nav>
  );
}

export default Sidebar;
