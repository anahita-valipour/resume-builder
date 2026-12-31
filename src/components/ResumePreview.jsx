import React from "react";

function ResumePreview({
  resume,
  selectedTemplate,
  selectedColor,
  selectedFont,
  selectedFontSize,
  selectedSpacing,
  selectshowProfilePhoto,
  showContactDetails,
  showAboutMe,
  handleEditSkill,
  handeleDeletSkill,
  handleEditExperience,
  handleDeleteExperience,
  handleSetIsPreviewOpen,
  isPreviewOpen,
}) {
  let titleStyle = "";

  if (selectedTemplate === "Modern") {
    titleStyle = "text-3xl font-extrabold text-theme sm:text-4xl";
  }

  if (selectedTemplate === "Minimal") {
    titleStyle = "text-2xl font-light text-theme sm:text-4xl";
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

        {/* ===== Fullscreen / Close ===== */}
        <button
          type="button"
          aria-label={isPreviewOpen ? "Close" : "Fullscreen"}
          title={isPreviewOpen ? "Close" : "Fullscreen"}
          onClick={handleSetIsPreviewOpen}
          className="cursor-pointer rounded-md p-1.5 text-gray-700 transition hover:bg-gray-100"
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
            {isPreviewOpen ? (
              // X icon
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              // Expand icon
              <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
            )}
          </svg>
        </button>
      </div>

      <article
        className="flex flex-col gap-5 text-sm text-gray-800 sm:gap-6"
        style={{
          fontFamily: selectedFont,
          fontSize: `${selectedFontSize}px`,
          lineHeight: Number(selectedSpacing),
        }}
      >
        {/* ===== Header ===== */}
        <header className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h1 className={titleStyle} style={{ color: selectedColor }}>
              {resume.fullName}
            </h1>

            <p className="mt-1 text-lg font-semibold text-gray-900 sm:text-xl">
              {resume.jobTitle}
            </p>

            {showContactDetails && (
              <ul className="mt-3 flex flex-col gap-1.5 text-xs text-gray-700 sm:flex-row sm:flex-wrap sm:divide-x sm:divide-gray-300 sm:text-sm">
                {/* ===== Email ===== */}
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
                  <span>{resume.email}</span>
                </li>

                {/* ===== Phone ===== */}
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
                  <span>{resume.phone}</span>
                </li>

                {/* ===== Location ===== */}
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
                  <span>{resume.location}</span>
                </li>
              </ul>
            )}
          </div>

          {/* ===== Profile Photo ===== */}
          {selectshowProfilePhoto && (
            <div className="size-16 shrink-0 rounded-full bg-gray-200 sm:size-24" />
          )}
        </header>

        {/* ===== About Me ===== */}
        {showAboutMe && (
          <section>
            <SectionTitle color={selectedColor}>About me</SectionTitle>
            <p className="mt-2">{resume.aboutMe}</p>
          </section>
        )}

        {/* ===== Experience ===== */}
        <section>
          <SectionTitle color={selectedColor}>Experience</SectionTitle>

          <ul className="mt-3 flex flex-col gap-2">
            {resume.experience.map((item) => (
              <li
                key={item.id}
                className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg border border-gray-200 bg-gray-50 py-1 ps-3 pe-1 text-xs"
              >
                <span className="font-semibold text-gray-900">
                  {item.jobTitle}
                </span>

                <span className="text-gray-600">{item.compony}</span>

                <span className="text-gray-500">
                  {item.startDate} – {item.isCarrent ? "Present" : item.endDate}
                </span>

                <ItemActions
                  onEdit={() => handleEditExperience(item.id)}
                  onDelete={() => handleDeleteExperience(item.id)}
                />
              </li>
            ))}
          </ul>
        </section>

        {/* ===== Skills ===== */}
        <section>
          <SectionTitle color={selectedColor}>Skills</SectionTitle>

          <ul className="mt-3 flex flex-wrap gap-2">
            {resume.skills.map((skill) => (
              <li
                key={skill.id}
                className="flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 py-1 ps-3 pe-1 text-xs"
              >
                <span className="font-semibold text-gray-900">
                  {skill.name}
                </span>

                <span className="text-gray-500 capitalize">{skill.level}</span>

                <ItemActions
                  onEdit={() => handleEditSkill(skill.id)}
                  onDelete={() => handeleDeletSkill(skill.id)}
                />
              </li>
            ))}
          </ul>
        </section>
      </article>
    </>
  );
}

// ===== Section Title =====
function SectionTitle({ color, children }) {
  return (
    <h2
      className="flex items-center gap-3 text-xs font-bold tracking-widest text-theme uppercase sm:text-sm"
      style={{ color }}
    >
      {children}
      <span className="h-px flex-1 bg-theme/60" aria-hidden="true" />
    </h2>
  );
}

// ===== Edit & Delete Buttons (Experience and Skills) =====
function ItemActions({ onEdit, onDelete }) {
  return (
    <span className="ms-auto flex gap-1 text-xs print:hidden">
      <button
        type="button"
        onClick={onEdit}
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
        onClick={onDelete}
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
  );
}

export default ResumePreview;