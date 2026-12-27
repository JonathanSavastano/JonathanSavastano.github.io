import { projects, projectPath, contact } from './projects';

const pages = [
  { title: 'Home', to: '/', meta: 'Page', icon: 'home', text: 'profile about board clock' },
  { title: 'Web development', to: '/web-projects', meta: 'Page', icon: 'web', text: 'projects websites tools' },
  { title: 'DevOps', to: '/devops-projects', meta: 'Page', icon: 'devops', text: 'projects infrastructure cloud kubernetes terraform ci/cd' },
  { title: 'Game development', to: '/game-projects', meta: 'Page', icon: 'game', text: 'projects games 3d art' },
  { title: 'Contact', to: '/contact', meta: 'Page', icon: 'mail', text: `email phone hire ${contact.email} ${contact.phone}` },
  { title: 'GitHub', href: contact.github, meta: 'External link', icon: 'external', text: 'code repositories source' },
  { title: 'LinkedIn', href: contact.linkedin, meta: 'External link', icon: 'external', text: 'profile hire work' },
];

const index = [
  ...pages,
  ...projects.map((p) => ({
    title: p.title,
    to: projectPath(p),
    meta: [p.key, ...(p.tech.length ? p.tech : [p.kind])].join(', '),
    icon: p.area,
    text: [p.kind, ...p.description, ...(p.reflection ?? [])].join(' '),
  })),
].map((item) => ({
  ...item,
  lowTitle: item.title.toLowerCase(),
  lowMeta: item.meta.toLowerCase(),
  lowText: item.text.toLowerCase(),
}));

function scoreToken(item, token) {
  if (item.lowTitle.startsWith(token)) return 8;
  if (item.lowTitle.includes(` ${token}`)) return 6;
  if (item.lowTitle.includes(token)) return 4;
  if (item.lowMeta.includes(token)) return 3;
  if (item.lowText.includes(token)) return 1;
  return 0;
}

// Every word typed has to match somewhere; title matches rank first.
export function search(query) {
  const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!tokens.length) return index.slice(0, pages.length);
  return index
    .map((item) => {
      const scores = tokens.map((t) => scoreToken(item, t));
      return { item, score: scores.includes(0) ? 0 : scores.reduce((a, b) => a + b) };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8)
    .map((r) => r.item);
}
