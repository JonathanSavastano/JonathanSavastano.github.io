import Icon from './Icon';

function IssueKey({ project }) {
  return (
    <span className="issue-key">
      <span className={`type-badge ${project.area}`}>
        <Icon name={project.area} size={12} />
      </span>
      {project.key}
    </span>
  );
}

export default IssueKey;
