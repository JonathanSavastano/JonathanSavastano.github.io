import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { search } from '../data/search';
import Icon from './Icon';

function Highlight({ text, query }) {
  const tokens = query.split(/\s+/).filter(Boolean);
  if (!tokens.length) return text;
  const escaped = tokens.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const parts = text.split(new RegExp(`(${escaped.join('|')})`, 'gi'));
  return parts.map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part));
}

function Search() {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const results = search(query);

  // "/" or Ctrl/Cmd+K jumps to search from anywhere
  useEffect(() => {
    const onKey = (e) => {
      const typing = e.target.closest?.('input, textarea, select, [contenteditable]');
      const combo = (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k';
      if (combo || (e.key === '/' && !typing && !e.ctrlKey && !e.metaKey && !e.altKey)) {
        e.preventDefault();
        inputRef.current.focus();
        inputRef.current.select();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const go = (item) => {
    if (!item) return;
    setOpen(false);
    setQuery('');
    inputRef.current.blur();
    if (item.href) window.open(item.href, '_blank', 'noopener');
    else navigate(item.to);
  };

  const onKeyDown = (e) => {
    if (e.key === 'Escape') {
      setOpen(false);
      inputRef.current.blur();
    } else if (e.key === 'Enter') {
      if (open) go(results[active]);
    } else if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && results.length) {
      e.preventDefault();
      setOpen(true);
      const step = e.key === 'ArrowDown' ? 1 : -1;
      setActive((active + step + results.length) % results.length);
    }
  };

  return (
    <div className="search" role="search">
      <Icon name="search" size={18} />
      <input
        ref={inputRef}
        type="text"
        role="combobox"
        aria-label="Search the site"
        aria-expanded={open}
        aria-controls="search-results"
        aria-autocomplete="list"
        aria-activedescendant={open && results.length ? `search-result-${active}` : undefined}
        placeholder="Search projects, tools, tech"
        autoComplete="off"
        spellCheck="false"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setActive(0);
          setOpen(true);
        }}
        onFocus={() => {
          setActive(0);
          setOpen(true);
        }}
        onBlur={() => setOpen(false)}
        onKeyDown={onKeyDown}
      />
      <kbd>/</kbd>
      {open && (
        // Keep focus in the input so blur doesn't close the list before the click lands
        <div className="search-panel" onMouseDown={(e) => e.preventDefault()}>
          <ul id="search-results" role="listbox" aria-label="Search results">
            {results.map((item, i) => (
              <li
                key={item.to ?? item.href}
                id={`search-result-${i}`}
                role="option"
                aria-selected={i === active}
                onMouseMove={() => setActive(i)}
                onClick={() => go(item)}
              >
                <Icon name={item.icon} size={18} />
                <span className="result-title"><Highlight text={item.title} query={query} /></span>
                <span className="result-meta"><Highlight text={item.meta} query={query} /></span>
              </li>
            ))}
          </ul>
          {!results.length && (
            <p className="search-empty" role="status">
              Nothing matches “{query}”. Try a technology like Unity or React.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default Search;
