import './ProjectList.css';

function ProjectList({ projects }) {
  return (
    <div className="project-list">
      {projects.map((project, index) => (
        <div className="project-list__item" key={`${project.img}-${index}`}>
          <img
            className="project-list__img"
            src={project.img}
            alt={project.category}
          />
        </div>
      ))}
    </div>
  );
}

export default ProjectList;
