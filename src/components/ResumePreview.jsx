import React from "react";

function ResumePreview({
  resume,
  selectedTemplate,
  selectedColor,
  selectedFont,
  selectedFontSize,
  selectedSpacing,selectshowProfilePhoto
  ,showContactDetails,showAboutMe,handleEditSkill,handeleDeletSkill
}) {
  let titleStyle = "";

  if (selectedTemplate === "Modern") {
    titleStyle = "text-3xl font-extrabold text-theme sm:text-4xl";
  }
  if (selectedTemplate === "Minimal") {
    titleStyle = "text-2xl font-light text-theme sm:text-4xl ";
  }
  if (selectedTemplate === "Professional") {
    titleStyle = "text-3xl font-serif text-slate-800 sm:text-4xl";
  }
  return (
    <>
      <div className="mb-3 flex items-center justify-between">
        <h2
          id="preview-title"
          className="flex items-center gap-2 text-sm font-semibold text-gray-900"
        >
          <span
            className="size-2.5 rounded-full bg-green-500"
            aria-hidden="true"
          />
          Live preview {selectedTemplate}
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
      <article
        className="flex flex-col gap-5 text-sm text-gray-800 sm:gap-6   "
        style={{
          fontFamily: selectedFont,
          fontSize: `${selectedFontSize}px`,
          lineHeight: Number(selectedSpacing ),
        }}
      >
        {/* ===== هدر ===== */}
        <header className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h1 className={titleStyle} style={{ color: selectedColor }}>
              {resume.fullName} 
            </h1>
            <p className="mt-1 text-lg font-semibold text-gray-900 sm:text-xl">
              {resume.jobTitle}
            </p>
{showContactDetails&&(            <ul className="mt-3 flex flex-col gap-1.5 text-xs text-gray-700 sm:flex-row sm:flex-wrap sm:divide-x sm:divide-gray-300 sm:text-sm">
              <li className="flex items-center gap-1.5 sm:px-3 sm:first:ps-0 sm:last:pe-0">
                <svg
                  className="size-4 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
                <span> {resume.email}</span>
              </li>

              <li className="flex items-center gap-1.5 sm:px-3 sm:first:ps-0 sm:last:pe-0">
                <svg
                  className="size-4 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
                </svg>
                <span> {resume.phone} </span>
              </li>

              <li className="flex items-center gap-1.5 sm:px-3 sm:first:ps-0 sm:last:pe-0">
                <svg
                  className="size-4 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span> {resume.location}</span>
              </li>
            </ul>)}

          </div>

          {/* جای عکس: بعداً <img> می‌شود */}
{selectshowProfilePhoto && (
  <div className="size-16 shrink-0 rounded-full bg-gray-200 sm:size-24" />
)}
        </header>

        {/* ===== About me ===== */}
        {showAboutMe&&(        <section>
          <h2
            className="flex items-center gap-3 text-xs font-bold tracking-widest text-theme uppercase sm:text-sm"
            style={{ color: selectedColor }}
          >
            About me
            <span className="h-px flex-1 bg-theme/60" aria-hidden="true" />
          </h2>
          <p className="mt-2">{resume.aboutMe} </p>
        </section>)}


        {/* ===== Experience ===== */}
        <section>
          <h2
            className="flex items-center gap-3 text-xs font-bold tracking-widest text-theme uppercase sm:text-sm"
            style={{ color: selectedColor }}
          >
            Experience
            <span className="h-px flex-1 bg-theme/60" aria-hidden="true" />
          </h2>

          <div className="mt-2">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="font-bold text-gray-900">Job title</h3>
              <span>2024 – Present</span>
            </div>
            <p className="text-gray-600">Company name</p>
            <ul className="mt-1 list-disc space-y-0.5 ps-5">
              <li className="marker:text-theme">First achievement.</li>
              <li className="marker:text-theme">Second achievement.</li>
            </ul>
          </div>

          <div className="mt-3">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="font-bold text-gray-900">Previous job title</h3>
              <span>2022 – 2024</span>
            </div>
            <p className="text-gray-600">Previous company</p>
            <ul className="mt-1 list-disc space-y-0.5 ps-5">
              <li className="marker:text-theme">Achievement.</li>
            </ul>
          </div>
        </section>

        {/* ===== Projects ===== */}
        <section>
          <h2
            className="flex items-center gap-3 text-xs font-bold tracking-widest text-theme uppercase sm:text-sm"
            style={{ color: selectedColor }}
          >
            Projects
            <span className="h-px flex-1 bg-theme/60" aria-hidden="true" />
          </h2>
          <h3 className="mt-2 font-bold text-gray-900">Project name</h3>
          <ul className="mt-1 list-disc ps-5">
            <li className="marker:text-theme">What the project does.</li>
          </ul>
        </section>

        {/* ===== Education ===== */}
        <section>
          <h2
            className="flex items-center gap-3 text-xs font-bold tracking-widest text-theme uppercase sm:text-sm"
            style={{ color: selectedColor }}
          >
            Education
            <span className="h-px flex-1 bg-theme/60" aria-hidden="true" />
          </h2>
          <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-4">
            <h3 className="font-bold text-gray-900">{resume.education} </h3>
            <span>2018 – 2022</span>
          </div>
          <p className="text-gray-600">University</p>
        </section>

        {/* ===== Skills ===== */}
        <section>
          <h2
            className="flex items-center gap-3 text-xs font-bold tracking-widest text-theme uppercase sm:text-sm"
            style={{ color: selectedColor }}
          >
            Skills
            <span className="h-px flex-1 bg-theme/60" aria-hidden="true" />
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {resume.skills.map((skill) => (
             <li
  key={skill.id}
  className="flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 py-1 ps-3 pe-1 text-xs"
>
  <span className="font-semibold text-gray-900">{skill.name}</span>
  <span className="text-gray-500 capitalize">{skill.level}</span>

<span className="flex gap-1 print:hidden">
<button
  type="button"
  onClick={() => handleEditSkill(skill.id)}
  className="inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 font-medium text-blue-600 transition hover:bg-blue-100"
>
  <svg
    className="size-3.5 shrink-0"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />
  </svg>
  Edit
</button>
<button
  type="button"
  onClick={() => handeleDeletSkill(skill.id)}
  className="inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 font-medium text-red-600 transition hover:bg-red-50"
>
  <svg
    className="size-3.5 shrink-0"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M3 6h18" />
    <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
    <path d="M10 11v6M14 11v6" />
  </svg>
  Delete
</button>


</span>
</li>
            ))}
          </ul>
        </section>
      </article>
    </>
  );
}

export default ResumePreview;
