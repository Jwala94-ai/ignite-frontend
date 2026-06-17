function ExperienceCard({ experience }) {
  return (
    <div className="card">
      <h2>💼 Experience</h2>

      {experience?.length ? (
        experience.map((item, index) => (
          <p key={index}>{item}</p>
        ))
      ) : (
        <p>No experience found</p>
      )}
    </div>
  );
}

export default ExperienceCard;