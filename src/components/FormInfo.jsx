import React from "react";

function FormInfo({
  fullName,
  jobTitle,
  phone,
  email,
  about,
  skill,
  skills,
  location,
  skillLevel,
  editSkill,
  experience,
  experiences,
  handleName,
  handleJob,
  handleEmail,
  handlePhone,
  handleLocation,
  handleAbout,
  handleSetSkillName,
  handlesetSkillLevel,
  handleAddSkill,
  saveEditSkill,
  handleAddExprience,
  setExperience,
  canAddExperience,
  editExperience,
  saveEditExperience,
}) {
  // ===== Resume Completion =====

  const hasSkills = skills.some(
    (item) => item.name.trim() !== ""
  );

  const hasExperience = experiences.length > 0;

  let count = 0;

  if (fullName.trim()) {
    count++;
  }

  if (jobTitle.trim()) {
    count++;
  }

  if (phone.trim()) {
    count++;
  }

  if (email.trim()) {
    count++;
  }

  if (location.trim()) {
    count++;
  }

  if (about.trim()) {
    count++;
  }

  if (hasSkills) {
    count++;
  }

  if (hasExperience) {
    count++;
  }

  const progress = (count / 8) * 100;

  return (
    <form className="flex flex-col gap-4 p-4 sm:p-6">

      {/* ===== Resume Completion ===== */}

      <div>
        <div className="flex items-baseline justify-between">
          <h2 className="text-base font-bold text-gray-900 sm:text-lg">
            Resume completion
          </h2>

          <span className="text-xl font-bold text-blue-600 sm:text-2xl">
            {progress}%
          </span>
        </div>

        <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-gray-200">
          <div
            className="h-full rounded-full bg-blue-600"
            style={{
              width: `${progress}%`,
            }}
          />
        </div>
      </div>

      {/* ===== Tips ===== */}

      {!phone.trim() && (
        <Tip text="Add your phone number" />
      )}

      {!fullName.trim() && (
        <Tip text="Add your full name" />
      )}

      {!jobTitle.trim() && (
        <Tip text="Add your job title" />
      )}

      {!email.trim() && (
        <Tip text="Add your email" />
      )}

      {!location.trim() && (
        <Tip text="Add your location" />
      )}

      {!about.trim() && (
        <Tip text="Add your about" />
      )}

      {!hasSkills && (
        <Tip text="Add at least one skill" />
      )}

      {!hasExperience && (
        <Tip text="Add at least one work experience" />
      )}

      {/* ===== Personal Information ===== */}

      <h3 className="flex items-center gap-3 text-base font-bold text-gray-900 sm:text-lg">
        <svg
          className="size-6 shrink-0 text-blue-600"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21a8 8 0 0 1 16 0" />
        </svg>

        Personal Information
      </h3>

      {/* ===== Full Name ===== */}

      <label
        htmlFor="fullName"
        className="grid grid-cols-1 gap-1.5 sm:grid-cols-[6rem_minmax(0,1fr)] sm:items-center sm:gap-3"
      >
        <span className="text-sm font-medium text-gray-800">
          Full name
        </span>

        <input
          type="text"
          name="fullName"
          placeholder="name"
          value={fullName}
          onChange={(e) => handleName(e.target.value)}
          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-2 focus:outline-blue-500"
        />
      </label>

      {/* ===== Job Title ===== */}

      <label
        htmlFor="jobTitle"
        className="grid grid-cols-1 gap-1.5 sm:grid-cols-[6rem_minmax(0,1fr)] sm:items-center sm:gap-3"
      >
        <span className="text-sm font-medium text-gray-800">
          Job title
        </span>

        <input
          type="text"
          name="jobTitle"
          value={jobTitle}
          onChange={(e) => handleJob(e.target.value)}
          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-2 focus:outline-blue-500"
        />
      </label>

      {/* ===== Email ===== */}

      <label
        htmlFor="email"
        className="grid grid-cols-1 gap-1.5 sm:grid-cols-[6rem_minmax(0,1fr)] sm:items-center sm:gap-3"
      >
        <span className="text-sm font-medium text-gray-800">
          Email
        </span>

        <input
          type="email"
          name="email"
          value={email}
          onChange={(e) => handleEmail(e.target.value)}
          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-2 focus:outline-blue-500"
        />
      </label>

      {/* ===== Phone & Location ===== */}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

        <label
          htmlFor="phone number"
          className="flex flex-col gap-1.5"
        >
          <span className="text-sm font-medium text-gray-800">
            Phone number
          </span>

          <input
            type="text"
            name="phone number"
            value={phone}
            onChange={(e) => handlePhone(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-2 focus:outline-blue-500"
          />
        </label>

        <label
          htmlFor="location"
          className="flex flex-col gap-1.5"
        >
          <span className="text-sm font-medium text-gray-800">
            Location
          </span>

          <input
            type="text"
            name="location"
            value={location}
            onChange={(e) => handleLocation(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-2 focus:outline-blue-500"
          />
        </label>
      </div>

      {/* ===== Skills ===== */}

      <div className="flex flex-col gap-1.5">
        <span className="text-sm font-medium text-gray-800">
          Skill
        </span>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-[minmax(0,1fr)_auto]">
          <input
            type="text"
            aria-label="Skill name"
            placeholder="e.g. React"
            value={skill}
            onChange={(e) =>
              handleSetSkillName(e.target.value)
            }
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-2 focus:outline-blue-500"
          />

          <select
            aria-label="Skill level"
            value={skillLevel}
            onChange={(e) =>
              handlesetSkillLevel(e.target.value)
            }
            className="w-full cursor-pointer rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 capitalize focus:outline-2 focus:outline-blue-500"
          >
            <option value="beginner">
              beginner
            </option>

            <option value="intermediate">
              intermediate
            </option>

            <option value="advance">
              advance
            </option>
          </select>
        </div>

        <button
          type="button"
          disabled={!skill.trim()}
          onClick={editSkill ? saveEditSkill : handleAddSkill}
          className="cursor-pointer rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white"
        >
          {editSkill ? "Update Skill" : "+ Add Skill"}
        </button>
      </div>

      {/* ===== Experience ===== */}

      <div className="flex flex-col gap-3">
        <span className="text-sm font-medium text-gray-800">
          Experience
        </span>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

          {/* ===== Experience Job Title ===== */}

          <input
            type="text"
            placeholder="Job title"
            value={experience.jobTitle}
            onChange={(e) =>
              setExperience({
                ...experience,
                jobTitle: e.target.value,
              })
            }
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-blue-500"
          />

          {/* ===== Company ===== */}

          <input
            type="text"
            placeholder="Company name"
            value={experience.compony}
            onChange={(e) =>
              setExperience({
                ...experience,
                compony: e.target.value,
              })
            }
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-blue-500"
          />

          {/* ===== Start Date ===== */}

          <label className="flex flex-col gap-1 text-sm">
            Start date

            <input
              type="date"
              value={experience.startDate}
              onChange={(e) =>
                setExperience({
                  ...experience,
                  startDate: e.target.value,
                })
              }
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-blue-500"
            />
          </label>

          {/* ===== End Date ===== */}

          <label className="flex flex-col gap-1 text-sm">
            End date

            <input
              type="date"
              value={experience.endDate}
              disabled={experience.isCarrent}
              onChange={(e) =>
                setExperience({
                  ...experience,
                  endDate: e.target.value,
                })
              }
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-blue-500 disabled:bg-gray-100"
            />
          </label>
        </div>

        {/* ===== Current Job ===== */}

        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={experience.isCarrent}
            onChange={(e) =>
              setExperience({
                ...experience,
                isCarrent: e.target.checked,
              })
            }
            className="size-4 cursor-pointer accent-blue-600"
          />

          I currently work here
        </label>

        {/* ===== Add & Update Experience ===== */}

        <button
          type="button"
          onClick={
            editExperience !== null
              ? saveEditExperience
              : handleAddExprience
          }
          disabled={!canAddExperience}
          className="cursor-pointer rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {editExperience !== null
            ? "Update Experience"
            : "Add Experience"}
        </button>
      </div>

      {/* ===== About Me ===== */}

      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-medium text-gray-800">
          About me
        </span>

        <textarea
          rows="4"
          value={about}
          onChange={(e) => handleAbout(e.target.value)}
          className="w-full resize-y rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-2 focus:outline-blue-500"
          maxLength={300}
        />

        <span
          className={` text-sm text-m ${
            about.length > 270
              ? "text-red-500"
              : "text-gray-400"
          }`}
        >
          {about.length} / 300
        </span>
      </label>

      {/* ===== Clear ===== */}

      <div className="border-t border-gray-200 pt-4">
        <button
          onClick={() => {
            handleName("");
            handleJob("");
            handleEmail("");
            handleLocation("");
            handlePhone("");
            handleAbout("");
          }}
          type="button"
          className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-red-500 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50"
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
            <path d="M3 6h18" />
            <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
            <path d="M10 11v6M14 11v6" />
          </svg>

          Clear information
        </button>
      </div>
    </form>
  );
}

// ===== Tip Component =====

function Tip({ text }) {
  return (
    <div className="flex items-center gap-3 rounded-lg bg-amber-100 px-4 py-3 text-sm font-medium text-amber-950">
      <svg
        className="size-5 shrink-0 text-amber-600"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M9 18h6M10 22h4" />
        <path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2V17h6v-.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2z" />
      </svg>

      {text}
    </div>
  );
}

export default FormInfo;