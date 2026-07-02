import { useState } from "react";
import axios from "axios";

import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";

function App() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);

  const uploadResume = async () => {
    if (!file) {
      alert("Please select a resume");
      return;
    }

    const formData = new FormData();

    formData.append(
      "file",
      file
    );

    try {
      const response =
        await axios.post(
         "https://ignite-resume-parser-8coc.vercel.app/api/parse",
          formData
        );

      setResult(
        response.data
      );

    } catch (error) {
      console.error(error);
      alert(
        "Failed to analyze resume"
      );
    }
  };

  const downloadReport = async () => {

    if (!result) {
      alert(
        "Analyze a resume first"
      );
      return;
    }

    try {

      const response =
        await axios.post(
         "https://ignite-resume-parser-8coc.vercel.app/api/report",
          result,
          {
            responseType: "blob"
          }
        );

      const url =
        window.URL.createObjectURL(
          new Blob([response.data])
        );

      const link =
        document.createElement("a");

      link.href = url;

      link.setAttribute(
        "download",
        "Ignite_Report.pdf"
      );

      document.body.appendChild(
        link
      );

      link.click();

      link.remove();

    } catch (error) {
      console.error(error);
      alert(
        "Failed to download report"
      );
    }
  };

  return (
    <div>

      <Navbar />

      <div className="upload-box">

        <input
          type="file"
          onChange={(e) =>
            setFile(
              e.target.files[0]
            )
          }
        />

        <button
          onClick={
            uploadResume
          }
        >
          Analyze Resume
        </button>

      </div>

      {result && (
        <>
          <Dashboard
            result={result}
          />

          <div
            style={{
              textAlign: "center",
              marginTop: "30px",
              marginBottom: "50px"
            }}
          >
            <button
              className="download-btn"
              onClick={
                downloadReport
              }
            >
              Download Report
            </button>
          </div>
        </>
      )}

    </div>
  );
}

export default App;