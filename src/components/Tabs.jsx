import React, { useState } from "react";

export default function Tabs({ contents }) {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="w-full">
      <div className="flex mt-4">
        {contents.map((item, index) => (
          <button
            key={index}
            type="button"
            className={`p-2 px-4 text-sm font-medium ${
              activeTab === index
                ? " bg-gray-300 text-white"
                : "text-gray-600"
            }`}
            onClick={() => setActiveTab(index)}
          >
            {item.tab_title}
          </button>
        ))}
      </div>
      <div className=" p-4 border-gray-300 border-2  bg-white">
        {contents[activeTab].tab_contents}
      </div>
    </div>
  );
}
