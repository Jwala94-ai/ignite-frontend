function PersonalInfoCard({ personalInfo }) {
  return (
    <div className="card">
      <h2>Personal Information</h2>

      <p><b>Name:</b> {personalInfo?.full_name}</p>
      <p><b>Email:</b> {personalInfo?.email}</p>
      <p><b>Phone:</b> {personalInfo?.phone}</p>
      <p><b>LinkedIn:</b> {personalInfo?.linkedin}</p>
      <p><b>GitHub:</b> {personalInfo?.github}</p>
    </div>
  );
}

export default PersonalInfoCard;