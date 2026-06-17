function CertificationsCard({ certifications }) {
  return (
    <div className="card">
      <h2>🏆 Certifications</h2>

      {certifications?.length ? (
        certifications.map((item, index) => (
          <p key={index}>{item}</p>
        ))
      ) : (
        <p>No certifications found</p>
      )}
    </div>
  );
}

export default CertificationsCard;