import { useEffect, useState } from "react";

import "./App.css";
import Header from "./components/Header";
import TemplateCard from "./components/TemplateCard";
import ResumePreview from "./components/ResumePreview";
import FormInfo from "./components/FormInfo";

import minimalImg from "../public/images/minimal.png";
import modernImg from "../public/images/modern.png";
import professionalImg from "../public/images/professional.png";
// Keep the original key so existing resumes remain accessible.
const STORAGE_KEY = "resuome-data";

function App() {
  // Load the saved resume when the app opens.
  const [savedResume] = useState(() => {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return JSON.parse(data) ?? {};
    } catch (error) {
      console.error("Could not load resume", error);
      return {};
    }
  });

  const [selectedTemplate, setSelectedTemplate] = useState("Modern");
  const [selectedColor, setSelectedColor] = useState("#2563eb");
  const [selectedFont, setSelectedFont] = useState("Arial");
  const [selectedFontSize, setSelectedFontSize] = useState(14);
  const [selectedSpacing, setSelectedSpacing] = useState(1.5);
  const [selectshowProfilePhoto, setShowProfilePhoto] = useState(true);
  const [showContactDetails, setShowContactDetails] = useState(true);
  const [showAboutMe, setShowAboutMe] = useState(true);
  const [activeTab, setActiveTab] = useState("content");
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  // ===== Personal Information =====
  const [fullName, setFullName] = useState(
    savedResume.fullName ?? "Anahita Valipour",
  );

  const [jobTitle, setJobTitle] = useState(
    savedResume.jobTitle ?? "Frontend Developer",
  );
  const [Email, SetEmail] = useState(
    savedResume.email ?? "anahita@example.com",
  );
  const [phone, setPhone] = useState(savedResume.phone ?? "604 555 0142");
  const [location, setlocation] = useState(
    savedResume.location ?? "Vancouver, BC",
  );
  const [about, setAbout] = useState(savedResume.aboutMe ?? "Vancouver, BC");

  // ===== Skills =====

  const [skills, setSkils] = useState(
    Array.isArray(savedResume.skills) ? savedResume.skills : [],
  );
  const [skillName, setSkillName] = useState("");
  const [skillLevel, setSkillLevel] = useState("beginner");
  const [editSkill, setEditSkill] = useState("");

  // ===== Experience =====

  const [experience, setExperience] = useState({
    jobTitle: "",
    compony: "",
    startDate: "",
    endDate: "",
    isCarrent: false,
  });

  const [experiences, setExperiences] = useState(
    Array.isArray(savedResume.experience) ? savedResume.experience : [],
  );
  const [editExperience, setEditExperience] = useState(null);

  function handleName(x) {
    setFullName(x);
  }

  function handleJob(x) {
    setJobTitle(x);
  }

  function handleEmail(x) {
    SetEmail(x);
  }

  function handlePhone(x) {
    setPhone(x);
  }

  function handleLocation(x) {
    setlocation(x);
  }

  function handleAbout(x) {
    setAbout(x);
  }

  function handleSectTemplate(x) {
    setSelectedTemplate(x);
  }

  function handleSelectedColor(color) {
    setSelectedColor(color);
  }

  function handleSetSkillName(x) {
    setSkillName(x);
  }

  function handlesetSkillLevel(x) {
    setSkillLevel(x);
  }

  // ===== Resume Data =====

  const myResume = {
    fullName,
    jobTitle,
    email: Email,
    phone,
    location,
    aboutMe: about,
    experience: experiences,
    skills,
  };

  const resumeText = JSON.stringify(myResume);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, resumeText);
    } catch (error) {
      console.error("Could not save resume", error);
    }
  }, [resumeText]);

  // ===== Experience Validation =====

  const canAddExperience = Boolean(
    experience.jobTitle.trim() &&
    experience.compony.trim() &&
    experience.startDate &&
    (experience.isCarrent || experience.endDate),
  );

  // ===== Reset Experience =====

  function resetExperience() {
    setExperience({
      jobTitle: "",
      compony: "",
      startDate: "",
      endDate: "",
      isCarrent: false,
    });

    setEditExperience(null);
  }

  // ===== Add Experience =====

  function handleAddExprience() {
    if (!canAddExperience) return;

    const newExperience = {
      ...experience,
      jobTitle: experience.jobTitle.trim(),
      compony: experience.compony.trim(),
      startDate: experience.startDate,
      endDate: experience.endDate,
      isCarrent: experience.isCarrent,
      id: Date.now(),
    };

    setExperiences((prev) => [newExperience, ...prev]);

    resetExperience();
  }

  // ===== Edit Experience =====

  function handleEditExperience(id) {
    const selectedExperience = experiences.find((item) => item.id === id);

    if (!selectedExperience) return;

    setActiveTab("content");

    setEditExperience(id);

    setExperience({
      jobTitle: selectedExperience.jobTitle,
      compony: selectedExperience.compony,
      startDate: selectedExperience.startDate,
      endDate: selectedExperience.endDate || "",
      isCarrent: selectedExperience.isCarrent,
    });
  }

  // ===== Save Edit Experience =====

  function saveEditExperience() {
    if (!canAddExperience || editExperience === null) return;

    const updatedExperience = {
      ...experience,
      id: editExperience,
      jobTitle: experience.jobTitle.trim(),
      compony: experience.compony.trim(),
      startDate: experience.startDate,
      endDate: experience.endDate,
      isCarrent: experience.isCarrent,
    };

    setExperiences((prev) =>
      prev.map((item) =>
        item.id === editExperience ? updatedExperience : item,
      ),
    );

    resetExperience();
  }

  // ===== Delete Experience =====

  function handleDeleteExperience(id) {
    setExperiences((prev) => prev.filter((item) => item.id !== id));

    if (editExperience === id) {
      resetExperience();
    }
  }

  // ===== Add Skill =====

  function handleAddSkill() {
    if (!skillName.trim()) return;

    const newSkill = {
      name: skillName.trim(),
      level: skillLevel,
      id: Date.now(),
    };

    setSkils((prev) => [newSkill, ...prev]);

    setSkillName("");
    setShowSucess(true);
  }

  // ===== Edit Skill =====

  function handleEditSkill(id) {
    const updateSkill = skills.find((skill) => skill.id === id);

    if (updateSkill) {
      setActiveTab("content");
      setEditSkill(id);
      setSkillName(updateSkill.name);
      setSkillLevel(updateSkill.level);
    }
  }

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape") {
        if (editSkill !== "") {
          setSkillName("");
          setEditSkill("");
          setSkillLevel("beginner");
        }
        if (editExperience !== null) {
          setExperience({
            jobTitle: "",
            compony: "",
            startDate: "",
            endDate: "",
            isCarrent: false,
          });
          setEditExperience(null)
        }
      }
    }
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [editSkill, editExperience]);
  // ===== Save Edit Skill =====

  function saveEditSkill() {
    if (!skillName.trim()) return;

    const updateSkill = skills.map((skill) =>
      skill.id === editSkill
        ? {
            ...skill,
            name: skillName.trim(),
            level: skillLevel,
          }
        : skill,
    );

    setSkils(updateSkill);

    setEditSkill("");
    setSkillName("");
    setShowSucess(true);
  }

  // ===== Delete Skill =====

  function deletSkill(id) {
    const updatedSkills = skills.filter((skill) => skill.id !== id);

    setSkils(updatedSkills);

    if (editSkill === id) {
      setEditSkill("");
      setSkillName("");
    }
  }
  const [showSucess, setShowSucess] = useState(false);
  useEffect(() => {
    if (showSucess === false) return;
    const timerId = setTimeout(() => {
      setShowSucess(false);
    }, 3000);
    return () => {
      clearTimeout(timerId);
    };
  }, [skills, showSucess]);
  useEffect(() => {
    if (fullName === "" && jobTitle === "") {
      document.title = "resumeBuilder";
    } else {
      document.title = `${fullName}-${jobTitle}`;
    }
  }, [fullName, jobTitle]);
  return (
    <>
      <Header
        onHandeleSelectedTemplate={handleSectTemplate}
        isPreviewOpen={isPreviewOpen}
        handleSetIsPreviewOpen={() => setIsPreviewOpen(true)}
      />

      <main className="min-h-screen bg-blue-50">
        <div className="mx-auto grid max-w-7xl items-start gap-6 p-4 sm:p-6 lg:grid-cols-[24rem_minmax(0,1fr)]">
          {/* ===== Tabs ===== */}

          <div className="rounded-2xl bg-white shadow-sm">
            <div
              role="tablist"
              className="flex items-center border-b border-gray-200 px-4 sm:px-6"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "content"}
                onClick={() => setActiveTab("content")}
                className="-mb-px flex flex-1 cursor-pointer items-center justify-center gap-2 border-b-4 border-transparent py-3 text-sm font-semibold text-gray-500 transition aria-selected:border-blue-600 aria-selected:text-blue-600 sm:text-base"
              >
                <svg
                  className="size-5 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
                  <path d="M14 3v5h5" />
                  <path d="M9 13h6M9 17h6" />
                </svg>
                Content
              </button>

              <span className="h-6 w-px bg-gray-300" aria-hidden="true" />

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "design"}
                onClick={() => setActiveTab("design")}
                className="-mb-px flex flex-1 cursor-pointer items-center justify-center gap-2 border-b-4 border-transparent py-3 text-sm font-semibold text-gray-500 transition aria-selected:border-blue-600 aria-selected:text-blue-600 sm:text-base"
              >
                <svg
                  className="size-5 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 6h8M16 6h4M4 12h3M11 12h9M4 18h10M18 18h2" />
                  <circle cx="14" cy="6" r="2" />
                  <circle cx="9" cy="12" r="2" />
                  <circle cx="16" cy="18" r="2" />
                </svg>
                Design
              </button>
            </div>

            {/* ===== Design ===== */}

            {activeTab === "design" && (
              <section className="min-h-80 p-4 sm:p-6">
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

                {/* ===== Theme Color ===== */}

                <div className="mt-6 border-t border-gray-200 pt-4">
                  <h2 className="text-base font-bold text-gray-900">
                    Theme color
                  </h2>

                  <div className="mt-3 flex flex-wrap gap-3 sm:gap-4">
                    <button
                      type="button"
                      aria-label="Blue"
                      className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#2563eb]"
                      onClick={() => handleSelectedColor("#2563eb")}
                    />

                    <button
                      type="button"
                      aria-label="Teal"
                      className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#22b8cf]"
                      onClick={() => handleSelectedColor("#22b8cf")}
                    />

                    <button
                      type="button"
                      aria-label="Green"
                      className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#15803b]"
                      onClick={() => handleSelectedColor("#15803b")}
                    />

                    <button
                      type="button"
                      aria-label="Purple"
                      className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#801574]"
                      onClick={() => handleSelectedColor("#801574")}
                    >
                      {selectedColor === "#801574" && <CheckIcon />}
                    </button>

                    <button
                      type="button"
                      aria-label="Coral"
                      className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#f4795f]"
                      onClick={() => handleSelectedColor("#f4795f")}
                    />

                    <button
                      type="button"
                      aria-label="Navy"
                      className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#1e3a8a]"
                      onClick={() => handleSelectedColor("#1e3a8a")}
                    />
                  </div>
                </div>

                {/* ===== Typography ===== */}

                <div className="mt-6 border-t border-gray-200 pt-4">
                  <h2 className="text-base font-bold text-gray-900">
                    Typography
                  </h2>

                  <div className="mt-3 flex flex-col gap-3 text-sm text-gray-800">
                    <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] items-center gap-3">
                      <label htmlFor="font-select">Font</label>

                      <select
                        id="font-select"
                        value={selectedFont}
                        onChange={(e) => setSelectedFont(e.target.value)}
                        className="w-full rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-900 focus:outline-2 focus:outline-blue-500"
                      >
                        <option value="Arial">Arial</option>
                        <option value="Georgia">Georgia</option>
                        <option value="Tahoma">Tahoma</option>
                        <option value="Times New Roman">Times New Roman</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-[5.5rem_minmax(0,1fr)_3.5rem] items-center gap-3">
                      <label htmlFor="font-size">Font size</label>

                      <input
                        id="font-size"
                        type="range"
                        min="12"
                        max="18"
                        value={selectedFontSize}
                        onChange={(e) => setSelectedFontSize(e.target.value)}
                        className="w-full cursor-pointer accent-blue-600"
                      />

                      <span className="text-end text-gray-700">
                        {selectedFontSize}px
                      </span>
                    </div>

                    <div className="grid grid-cols-[5.5rem_minmax(0,1fr)_3.5rem] items-center gap-3">
                      <label htmlFor="line-spacing">Line spacing</label>

                      <input
                        id="line-spacing"
                        type="range"
                        min="1"
                        max="2"
                        step="0.1"
                        value={selectedSpacing}
                        onChange={(e) => setSelectedSpacing(e.target.value)}
                        className="w-full cursor-pointer accent-blue-600"
                      />

                      <span className="text-end text-gray-700">
                        {selectedSpacing}
                      </span>
                    </div>
                  </div>
                </div>

                {/* ===== Visible Sections ===== */}

                <div className="mt-6 border-t border-gray-200 pt-4">
                  <h2 className="text-base font-bold text-gray-900">
                    Visible sections
                  </h2>

                  <ul className="mt-2 text-sm text-gray-800">
                    <ToggleRow
                      label="Profile photo"
                      checked={selectshowProfilePhoto}
                      onChange={(e) => setShowProfilePhoto(e.target.checked)}
                    />

                    <ToggleRow
                      label="Contact details"
                      checked={showContactDetails}
                      onChange={(e) => setShowContactDetails(e.target.checked)}
                    />

                    <ToggleRow
                      label="About me"
                      checked={showAboutMe}
                      onChange={(e) => setShowAboutMe(e.target.checked)}
                    />
                  </ul>
                </div>
              </section>
            )}

            {/* ===== Content ===== */}
            {showSucess && (
              <div className="mb-4 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700 shadow-sm">
                Skill saved successfully!
              </div>
            )}
            {activeTab === "content" && (
              <FormInfo
                fullName={fullName}
                handleName={handleName}
                jobTitle={jobTitle}
                handleJob={handleJob}
                email={Email}
                handleEmail={handleEmail}
                phone={phone}
                handlePhone={handlePhone}
                location={location}
                handleLocation={handleLocation}
                about={about}
                handleAbout={handleAbout}
                skill={skillName}
                skills={skills}
                handleSetSkillName={handleSetSkillName}
                skillLevel={skillLevel}
                handlesetSkillLevel={handlesetSkillLevel}
                handleAddSkill={handleAddSkill}
                editSkill={editSkill}
                saveEditSkill={saveEditSkill}
                experience={experience}
                experiences={experiences}
                setExperience={setExperience}
                handleAddExprience={handleAddExprience}
                canAddExperience={canAddExperience}
                editExperience={editExperience}
                saveEditExperience={saveEditExperience}
              />
            )}
          </div>

          {/* ===== Resume Preview ===== */}

          <div
            className={
              isPreviewOpen ? "fixed inset-0 z-50 bg-gray-200 p-8" : ""
            }
          >
            <section aria-labelledby="preview-title">
              <div className="min-h-112 rounded-sm border-t-6 border-theme bg-white p-4 shadow-lg shadow-blue-900/10 sm:p-8 lg:min-h-160">
                <ResumePreview
                isPreviewOpen={isPreviewOpen}
                  resume={myResume}
                  selectedTemplate={selectedTemplate}
                  selectedColor={selectedColor}
                  selectedFont={selectedFont}
                  selectedFontSize={selectedFontSize}
                  selectedSpacing={selectedSpacing}
                  selectshowProfilePhoto={selectshowProfilePhoto}
                  showContactDetails={showContactDetails}
                  showAboutMe={showAboutMe}
                  handleEditSkill={handleEditSkill}
                  handeleDeletSkill={deletSkill}
                  handleEditExperience={handleEditExperience}
                  handleDeleteExperience={handleDeleteExperience}
                  handleSetIsPreviewOpen={() =>
                    setIsPreviewOpen((prev) => !prev)
                  }
                />
              </div>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}

function CheckIcon() {
  return (
    <svg
      className="size-5 text-white"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function ToggleRow({ label, checked, onChange }) {
  return (
    <li className="border-b border-gray-200 last:border-b-0">
      <label className="flex cursor-pointer items-center justify-between gap-4 py-2.5">
        <span>{label}</span>

        <input
          type="checkbox"
          className="peer sr-only"
          checked={checked}
          onChange={onChange}
        />

        <span
          aria-hidden="true"
          className="relative h-6 w-11 shrink-0 rounded-full bg-gray-300 transition-colors after:absolute after:start-0.5 after:top-0.5 after:size-5 after:rounded-full after:bg-white after:shadow after:transition-all peer-checked:bg-blue-600 peer-checked:after:translate-x-5 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue-500 rtl:peer-checked:after:-translate-x-5"
        />
      </label>
    </li>
  );
}

export default App;
