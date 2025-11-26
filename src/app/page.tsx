"use client";
import React, { useState } from "react";
import Editor from "./components/Editor";
import Preview from "./components/Preview";
import { ResumeData } from "./types/resume";

export default function HomePage() {
  // <-- EMPTY initial state (no autofill), educations & certifications arrays added
  const [data, setData] = useState<ResumeData>({
    fullName: "",
    title: "",
    summary: "",
    skills: [],
    experiences: [],
    educations: [],        // now an array
    certifications: [],    // new
    contact: "",
  });

  const [theme, setTheme] = useState<string>("light");

  return (
    <main className="min-h-screen bg-slate-50 p-4 md:p-6">
      <h1 className=" text-[40px] font-bold ">Resume Builder</h1>
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Editor */}
        <div className="lg:col-span-1 bg-white rounded-lg shadow-sm overflow-auto">
          <h2 className="p-4 font-bold border-b">Editor</h2>
          <Editor data={data} setData={setData} />
        </div>

        {/* Preview */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-sm overflow-auto">
          <h2 className="p-4 font-bold border-b">Preview</h2>
          <Preview data={data} theme={theme} setTheme={setTheme} />
        </div>
      </div>
    </main>
  );
}
