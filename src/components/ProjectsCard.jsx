function ProjectsCard({ projects }) {
  return (
    <div className="card">
      <h2>🚀 Projects</h2>

      {projects?.length ? (
        projects.map((item, index) => (
          <p key={index}>{item}</p>
        ))
      ) : (
        <p>No projects found</p>
      )}
    </div>
  );
}

export default ProjectsCard;