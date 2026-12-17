import { useState } from "react";
import minimalImg from "../public/images/minimal.png";
import modernImg from "../public/images/modern.png";
import professionalImg from "../public/images/professional.png";
import "./App.css";
import Header from "./components/Header";
import TemplateCard from "./components/TemplateCard";
import ResumePreview from "./components/ResumePreview";

function App() {
  const [selectedTemplate,setSelectedTemplate]=useState('Modern')
  const myResume = {
    fullName: "Anahita valipour",
    jobTitle: "Frontend Developer",
    email: "anahita@example.com",
    phone: "604 555 0142",
    location: "Vancouver, BC",
    aboutMe: "I build web applications with React and JavaScript.",
    experience: [],
    projects: [
      { title: "Bookstore", description: "A searchable book catalog." },
    ],
    education: "Bachelor’s degree",
    skills: ["React", "JavaScript", "CSS"]
    ,
  };
  return (
    <>
      <Header />
      <main className="min-h-screen bg-blue-50">
        <div className="mx-auto grid max-w-7xl items-start gap-6 p-4 sm:p-6 lg:grid-cols-[24rem_minmax(0,1fr)]">
          <section className="min-h-80 rounded-2xl bg-white p-4 shadow-sm sm:p-6">
            <div className="grid max-w-md grid-cols-3 gap-2 sm:gap-3">
              <TemplateCard image={modernImg} title="Modern" selectedTemplate={selectedTemplate} setSelectedTemplate={setSelectedTemplate} />
              <TemplateCard image={minimalImg} title="Minimal"  selectedTemplate={selectedTemplate}  setSelectedTemplate={setSelectedTemplate}  />
              <TemplateCard image={professionalImg} title="Professional"  selectedTemplate={selectedTemplate}   setSelectedTemplate={setSelectedTemplate} />
            </div>
          </section>

          <section aria-labelledby="preview-title">
 

            <div className="min-h-112 rounded-sm border-t-6 border-theme bg-white p-4 shadow-lg shadow-blue-900/10 sm:p-8 lg:min-h-160">
              <ResumePreview resume={myResume} selectedTemplate={selectedTemplate} />
            </div>
          </section>
        </div>
      </main>
    </>
  );
}

export default App;
