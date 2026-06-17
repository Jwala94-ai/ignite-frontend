function SkillsCard({ skills }) {
  return (
    <div className="card">
      <h2>Skills</h2>

      <ul>
        {skills?.technical?.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </div>
  );
}

export default SkillsCard;