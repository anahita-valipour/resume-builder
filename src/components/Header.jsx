
import React from "react";

function Header({ onHandeleSelectedTemplate ,handleSetIsPreviewOpen}) {
  return (
    <header className="flex h-14 items-center justify-between gap-3 border-b border-gray-200 bg-white px-4 sm:h-16 sm:px-6">

      {/* سمت چپ: لوگو و عنوان */}
      <div className="flex min-w-0 items-center gap-3 sm:gap-4">
        <div className="flex shrink-0 items-center gap-2">
          <svg
            className="size-7 text-blue-600 sm:size-8"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M6 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6H6z" />
            <path d="M14 2v4a2 2 0 0 0 2 2h4z" fill="#fff" fillOpacity="0.4" />
          </svg>

          <span className="text-xl font-bold text-gray-900 sm:text-2xl">
            Resumio
          </span>
        </div>

        <div className="hidden h-6 w-px bg-gray-300 sm:block" aria-hidden="true" />

        <span className="hidden min-w-0 truncate text-lg font-medium text-gray-800 sm:block">
          My resume
        </span>
      </div>

      {/* سمت راست: Undo، Preview و آواتار */}
      <div className="flex shrink-0 items-center gap-3 sm:gap-4">

        <button
          type="button"
          onClick={() => onHandeleSelectedTemplate("Modern")}
          aria-label="Back to Modern"
          title="Back to Modern"
          className="flex size-10 cursor-pointer items-center justify-center rounded-lg border border-gray-300 text-gray-700 transition hover:bg-gray-100"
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
            <path d="M3 7v6h6" />
            <path d="M3 13a9 9 0 1 1 2.64 6.36" />
          </svg>
        </button>

        <button
          type="button"
          onClick={handleSetIsPreviewOpen}
          aria-label="Preview"
          className="flex size-10 cursor-pointer items-center justify-center gap-2 rounded-lg border border-gray-800 text-sm font-semibold text-gray-900 transition hover:bg-gray-100 sm:size-auto sm:px-4 sm:py-2"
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
            <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
            <circle cx="12" cy="12" r="3" />
          </svg>

          <span className="hidden sm:inline">Preview</span>
        </button>

        <div className="flex size-9 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700 sm:size-10">
          AA
        </div>
      </div>
    </header>
  );
}

export default Header;
