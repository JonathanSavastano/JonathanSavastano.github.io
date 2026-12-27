import { contact } from '../data/projects';
import useTitle from '../useTitle';
import './Contact.css';

const rows = [
  { label: 'Email', value: contact.email, href: `mailto:${contact.email}` },
  { label: 'Phone', value: contact.phone, href: contact.phoneHref },
  { label: 'GitHub', value: 'JonathanSavastano', href: contact.github, external: true },
  { label: 'LinkedIn', value: 'jonathan-savastano', href: contact.linkedin, external: true },
];

function Contact() {
  useTitle('Contact');
  return (
    <div className="page">
      <h1>Contact</h1>
      <dl className="contact-list">
        {rows.map((row) => (
          <div key={row.label}>
            <dt>{row.label}</dt>
            <dd>
              <a href={row.href} {...(row.external && { target: '_blank', rel: 'noopener noreferrer' })}>
                {row.value}
              </a>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default Contact;
