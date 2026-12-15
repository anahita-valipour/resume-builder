import { useState } from "react";
import minimalImg from "../public/images/minimal.png";
import modernImg from "../public/images/modern.png";
import professionalImg from "../public/images/professional.png";
import "./App.css";
import Header from "./components/Header";
import TemplateCard from "./components/TemplateCard";
import ResumePreview from "./components/ResumePreview";

function App() {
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
              <TemplateCard image={modernImg} title="Modern" />
              <TemplateCard image={minimalImg} title="Minimal" />
              <TemplateCard image={professionalImg} title="Professional" />
            </div>
          </section>

          <section aria-labelledby="preview-title">
            <div className="mb-3 flex items-center justify-between">
              <h2
                id="preview-title"
                className="flex items-center gap-2 text-sm font-semibold text-gray-900"
              >
                <span
                  className="size-2.5 rounded-full bg-green-500"
                  aria-hidden="true"
                />
                Live preview
              </h2>

              <button
                type="button"
                aria-label="Fullscreen"
                className="cursor-pointer rounded-md p-1.5 text-gray-700 transition hover:bg-white/70"
              >
                <svg
                  className="size-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M8 3H5a2 2 0 0 0-2 2v3" />
                  <path d="M21 8V5a2 2 0 0 0-2-2h-3" />
                  <path d="M3 16v3a2 2 0 0 0 2 2h3" />
                  <path d="M16 21h3a2 2 0 0 0 2-2v-3" />
                </svg>
              </button>
            </div>

            <div className="min-h-112 rounded-sm border-t-6 border-theme bg-white p-4 shadow-lg shadow-blue-900/10 sm:p-8 lg:min-h-160">
              <ResumePreview resume={myResume} />
            </div>
          </section>
        </div>
      </main>
    </>
  );
}

export default App;
