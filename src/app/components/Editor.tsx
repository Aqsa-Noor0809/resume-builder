"use client";
import React from "react";
import { ResumeData, Experience, Education } from "../types/resume";
import { v4 as uuidv4 } from "uuid";

type Props = {
  data: ResumeData;
  setData: (d: ResumeData) => void;
};

export default function Editor({ data, setData }: Props) {
  // Skills
  const addSkill = () => setData({ ...data, skills: [...(data.skills || []), ""] });
  const updateSkill = (idx: number, val: string) => {
    const skills = [...(data.skills || [])];
    skills[idx] = val;
    setData({ ...data, skills });
  };
  const removeSkill = (idx: number) => {
    const skills = (data.skills || []).filter((_, i) => i !== idx);
    setData({ ...data, skills });
  };

  // Experience
  const addExperience = () => {
    const exp: Experience = {
      id: uuidv4(),
      title: "",
      company: "",
      start: "",
      end: "",
      description: "",
    };
    setData({ ...data, experiences: [...(data.experiences || []), exp] });
  };

  const updateExperience = (id: string, patch: Partial<Experience>) => {
    const experiences = (data.experiences || []).map((e) =>
      e.id === id ? { ...e, ...patch } : e
    );
    setData({ ...data, experiences });
  };

  const removeExperience = (id: string) =>
    setData({
      ...data,
      experiences: (data.experiences || []).filter((e) => e.id !== id),
    });

  // Education (multiple)
  const addEducation = () => {
    const ed: Education = {
      id: uuidv4(),
      school: "",
      degree: "",
      start: "",
      end: "",
      notes: "",
    };
    setData({ ...data, educations: [...(data.educations || []), ed] });
  };

  const updateEducation = (id: string, patch: Partial<Education>) => {
    const educations = (data.educations || []).map((e) =>
      e.id === id ? { ...e, ...patch } : e
    );
    setData({ ...data, educations });
  };

  const removeEducation = (id: string) =>
    setData({ ...data, educations: (data.educations || []).filter((e) => e.id !== id) });

  // Certifications (simple list)
  const addCert = () => setData({ ...data, certifications: [...(data.certifications || []), ""] });
  const updateCert = (idx: number, val: string) => {
    const certifications = [...(data.certifications || [])];
    certifications[idx] = val;
    setData({ ...data, certifications });
  };
  const removeCert = (idx: number) => {
    const certifications = (data.certifications || []).filter((_, i) => i !== idx);
    setData({ ...data, certifications });
  };

  return (
    <div className="space-y-4 p-4">
      {/* Name */}
      <div>
        <label className="block text-sm font-medium">Full name</label>
        <input
          value={data.fullName}
          onChange={(e) => setData({ ...data, fullName: e.target.value })}
          className="mt-1 p-2 border rounded w-full"
          placeholder="Full name"
        />
      </div>

      {/* Title */}
      <div>
        <label className="block text-sm font-medium">Title</label>
        <input
          value={data.title}
          onChange={(e) => setData({ ...data, title: e.target.value })}
          className="mt-1 p-2 border rounded w-full"
          placeholder="Professional title (e.g. Frontend Developer)"
        />
      </div>

      {/* Summary */}
      <div>
        <label className="block text-sm font-medium">Summary</label>
        <textarea
          value={data.summary}
          onChange={(e) => setData({ ...data, summary: e.target.value })}
          className="mt-1 p-2 border rounded w-full"
          rows={3}
          placeholder="Short summary about you (optional)"
        />
        <p className="text-xs text-gray-400 mt-1">Leave empty to hide this section in the preview.</p>
      </div>

      {/* Skills */}
      <div className="border-t pt-3">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">Skills</h3>
          <button onClick={addSkill} className="text-sm underline">
            + Add
          </button>
        </div>
        <div className="mt-2 space-y-2">
          {(data.skills || []).map((s, i) => (
            <div key={i} className="flex gap-2">
              <input
                value={s}
                onChange={(e) => updateSkill(i, e.target.value)}
                className="flex-1 p-2 border rounded"
                placeholder="Skill (e.g. React)"
              />
              <button
                onClick={() => removeSkill(i)}
                className="px-3 rounded bg-red-50 text-red-700"
                aria-label="remove skill"
                title="Remove skill"
              >
                x
              </button>
            </div>
          ))}
          {(data.skills || []).length === 0 && (
            <p className="text-xs text-gray-400">Leave empty to hide skills in preview.</p>
          )}
        </div>
      </div>

      {/* Experience */}
      <div className="border-t pt-3">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">Experience</h3>
          <button onClick={addExperience} className="text-sm underline">
            + Add
          </button>
        </div>

        <div className="mt-2 space-y-3">
          {(data.experiences || []).map((exp) => (
            <div key={exp.id} className="p-3 border rounded">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                <input
                  className="p-2 border rounded"
                  value={exp.title}
                  onChange={(e) => updateExperience(exp.id, { title: e.target.value })}
                  placeholder="Job title"
                />
                <input
                  className="p-2 border rounded"
                  value={exp.company}
                  onChange={(e) => updateExperience(exp.id, { company: e.target.value })}
                  placeholder="Company"
                />
              </div>

              <div className="grid grid-cols-2 gap-2 mt-2">
                <input
                  className="p-2 border rounded"
                  value={exp.start}
                  onChange={(e) => updateExperience(exp.id, { start: e.target.value })}
                  placeholder="Start (e.g. 01-2021)"
                />
                <input
                  className="p-2 border rounded"
                  value={exp.end}
                  onChange={(e) => updateExperience(exp.id, { end: e.target.value })}
                  placeholder="End (e.g. Present)"
                />
              </div>

              <textarea
                className="mt-2 p-2 border rounded w-full"
                value={exp.description}
                onChange={(e) => updateExperience(exp.id, { description: e.target.value })}
                rows={3}
                placeholder="Describe your work (optional)"
              />
              <div className="mt-2 flex justify-end">
                <button
                  onClick={() => removeExperience(exp.id)}
                  className="px-3 py-1 text-sm bg-red-50 text-red-700 rounded"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          {(data.experiences || []).length === 0 && (
            <p className="text-xs text-gray-400">No experience added. Add to show this section in preview.</p>
          )}
        </div>
      </div>

      {/* Education (multiple entries) */}
      <div className="border-t pt-3">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">Education</h3>
          <button onClick={addEducation} className="text-sm underline">
            + Add
          </button>
        </div>

        <div className="mt-2 space-y-3">
          {(data.educations || []).map((ed) => (
            <div key={ed.id} className="p-3 border rounded">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                <input
                  className="p-2 border rounded"
                  value={ed.school}
                  onChange={(e) => updateEducation(ed.id, { school: e.target.value })}
                  placeholder="School / University"
                />
                <input
                  className="p-2 border rounded"
                  value={ed.degree}
                  onChange={(e) => updateEducation(ed.id, { degree: e.target.value })}
                  placeholder="Degree (e.g. BSc / Matric)"
                />
              </div>

              <div className="grid grid-cols-2 gap-2 mt-2">
                <input
                  className="p-2 border rounded"
                  value={ed.start}
                  onChange={(e) => updateEducation(ed.id, { start: e.target.value })}
                  placeholder="Start"
                />
                <input
                  className="p-2 border rounded"
                  value={ed.end}
                  onChange={(e) => updateEducation(ed.id, { end: e.target.value })}
                  placeholder="End"
                />
              </div>

              <textarea
                className="mt-2 p-2 border rounded w-full"
                value={ed.notes}
                onChange={(e) => updateEducation(ed.id, { notes: e.target.value })}
                rows={2}
                placeholder="Notes (optional)"
              />

              <div className="mt-2 flex justify-end">
                <button
                  onClick={() => removeEducation(ed.id)}
                  className="px-3 py-1 text-sm bg-red-50 text-red-700 rounded"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          {(data.educations || []).length === 0 && (
            <p className="text-xs text-gray-400">No education added. Add entries like Matric → Intermediate → University.</p>
          )}
        </div>
      </div>

      {/* Certifications */}
      <div className="border-t pt-3">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">Certifications</h3>
          <button onClick={addCert} className="text-sm underline">
            + Add
          </button>
        </div>

        <div className="mt-2 space-y-2">
          {(data.certifications || []).map((c, i) => (
            <div key={i} className="flex gap-2">
              <input
                value={c}
                onChange={(e) => updateCert(i, e.target.value)}
                className="flex-1 p-2 border rounded"
                placeholder="Certification name (e.g. AWS Certified)"
              />
              <button
                onClick={() => removeCert(i)}
                className="px-3 rounded bg-red-50 text-red-700"
                aria-label="remove cert"
              >
                x
              </button>
            </div>
          ))}

          {(data.certifications || []).length === 0 && (
            <p className="text-xs text-gray-400">Add certifications to show them in the preview.</p>
          )}
        </div>
      </div>

      {/* Contact */}
      <div className="border-t pt-3">
        <label className="block text-sm font-medium">Contact</label>
        <input
          value={data.contact}
          onChange={(e) => setData({ ...data, contact: e.target.value })}
          className="mt-1 p-2 border rounded w-full"
          placeholder="email | phone | linkedin (optional)"
        />
        <p className="text-xs text-gray-400 mt-1">Leave empty to hide contact details in preview.</p>
      </div>
    </div>
  );
}
