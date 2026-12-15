import React from 'react'
function TemplateCard({ image, title }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <img
        src={image}
        alt=""
        className="w-full rounded-lg border border-gray-200 shadow-sm"
      />
      <p className="text-xs font-medium text-gray-800 sm:text-sm">{title}</p>
    </div>
  );
}

export default TemplateCard;