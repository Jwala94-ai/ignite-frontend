import { CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

function ATSScoreCard({ score }) {
  return (
    <div
      style={{
        width: "250px",
        margin: "20px auto",
      }}
    >
      <h2>ATS Score</h2>

      <CircularProgressbar
        value={score}
        text={`${score}%`}
      />
    </div>
  );
}

export default ATSScoreCard;