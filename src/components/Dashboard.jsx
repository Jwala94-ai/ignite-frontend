import ATSScoreCard from "./ATSScoreCard";
import PersonalInfoCard from "./PersonalInfoCard";
import SkillsCard from "./SkillsCard";
import EducationCard from "./EducationCard";
import ExperienceCard from "./ExperienceCard";
import ProjectsCard from "./ProjectsCard";
import CertificationsCard from "./CertificationsCard";
import RecommendationsCard from "./RecommendationsCard";

function Dashboard({ result }) {
  return (
    <div className="dashboard">

      <div className="top-section">
        <ATSScoreCard
          score={result.ats.ats_score}
        />
      </div>

      <div className="dashboard-grid">

        <PersonalInfoCard
          personalInfo={result.personal_info}
        />

        <SkillsCard
          skills={result.skills}
        />

        {/* <EducationCard
          education={result.education}
        /> */}

        {/* <ExperienceCard
          experience={result.experience}
        /> */}

        {/* <ProjectsCard
          projects={result.projects}
        /> */}

        {/* <CertificationsCard
          certifications={result.certifications}
        /> */}

        <RecommendationsCard
          ats={result.ats}
        />

      </div>

    </div>
  );
}

export default Dashboard;