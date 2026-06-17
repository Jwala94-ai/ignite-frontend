function EducationCard({ education }) {
  return (
    <div className="card">
      <h2>🎓 Education</h2>

      {education?.length ? (
        education.map((item, index) => (
          <p key={index}>{item}</p>
        ))
      ) : (
        <p>No education found</p>
      )}
    </div>
  );
}

export default EducationCard;