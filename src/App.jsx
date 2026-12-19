import { useState } from "react";
import minimalImg from "../public/images/minimal.png";
import modernImg from "../public/images/modern.png";
import professionalImg from "../public/images/professional.png";
import "./App.css";
import Header from "./components/Header";
import TemplateCard from "./components/TemplateCard";
import ResumePreview from "./components/ResumePreview";

function App() {
  const [selectedTemplate, setSelectedTemplate] = useState("Modern");
  const [selectedColor, setSelectedColor] = useState("#2563eb");
  const [selectedFont, setSelectedFont] = useState("Arial");
  function handleSectTemplate(x) {
    setSelectedTemplate(x);
  }
  function handleSelectedColor(color) {
    setSelectedColor(color);
    console.log(selectedColor)
  }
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
    skills: ["React", "JavaScript", "CSS"],
  };
  return (
    <>
      <Header onHandeleSelectedTemplate={handleSectTemplate} />

      <main className="min-h-screen bg-blue-50">
        <div className="mx-auto grid max-w-7xl items-start gap-6 p-4 sm:p-6 lg:grid-cols-[24rem_minmax(0,1fr)]">
          <section className="min-h-80 rounded-2xl bg-white p-4 shadow-sm sm:p-6">
            <div className="grid max-w-md grid-cols-3 gap-2 sm:gap-3">
              <TemplateCard
                image={modernImg}
                title="Modern"
                selectedTemplate={selectedTemplate}
                setSelectedTemplate={handleSectTemplate}
              />
              <TemplateCard
                image={minimalImg}
                title="Minimal"
                selectedTemplate={selectedTemplate}
                setSelectedTemplate={handleSectTemplate}
              />
              <TemplateCard
                image={professionalImg}
                title="Professional"
                selectedTemplate={selectedTemplate}
                setSelectedTemplate={handleSectTemplate}
              />
            </div>
            <div>
              <h2>Teme Color</h2>
              <div className="flex gap-4">
                <button className="bg-[#2563eb] rounded-full size-10" onClick={()=>handleSelectedColor("#2563eb")}></button>
                <button className="bg-[#15803b] rounded-full size-10" onClick={()=>handleSelectedColor("#15803b")}></button>
                <button className="bg-[#801574] rounded-full size-10" onClick={()=>handleSelectedColor("#801574")}></button>
              </div>
            </div>
            <div>
              <h2>typoghraphy</h2>
              <span>font</span>
              <select name="" id="" onChange={(e)=>setSelectedFont(e.target.value)} value={selectedFont} >
                <option value="Arial">Arial</option>
                <option value="Georgia">Georgia</option>
                <option value="Tahoma">Tahoma</option>
                <option value="Time new roman">Time new roman</option>
              </select>
            </div>
          </section>
          <section aria-labelledby="preview-title">
            <div className="min-h-112 rounded-sm border-t-6 border-theme bg-white p-4 shadow-lg shadow-blue-900/10 sm:p-8 lg:min-h-160">
              <ResumePreview
                resume={myResume}
                selectedTemplate={selectedTemplate}
                selectedColor={selectedColor}
              />
            </div>
          </section>
        </div>
      </main>
    </>
  );
}

export default App;
