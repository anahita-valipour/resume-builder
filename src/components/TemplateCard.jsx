import React from 'react'

function TemplateCard({ image, title,selectedTemplate,setSelectedTemplate }) {
  function handleSectTemplate(x){
   setSelectedTemplate(x)
  }
  return (
    <div className="flex flex-col items-center gap-2">
      <img
        src={image}
        alt=""
        className={`w-full rounded-lg border  shadow-sm ${selectedTemplate===title?"border-blue-400":"border-gray-200"}`}
        onClick={()=>handleSectTemplate(title)}
      />
      <p className="text-xs font-medium text-gray-800 sm:text-sm">{title}</p>
    </div>
  );
}

export default TemplateCard;