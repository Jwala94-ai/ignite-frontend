function RecommendationsCard({ ats }) {
  return (
    <div className="card">
      <h2>Recommendations</h2>

      <h3>Strengths</h3>

      <ul>
        {ats?.strengths?.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <h3>Weaknesses</h3>

      <ul>
        {ats?.weaknesses?.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default RecommendationsCard;