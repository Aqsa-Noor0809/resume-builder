"use client";
import React, { useRef } from "react";
import { ResumeData } from "../types/resume";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

type Props = {
  data: ResumeData;
  theme: string;
  setTheme: (t: string) => void;
};

const themeMap: Record<string, string> = {
  light: "bg-white text-gray-900",
  dark: "bg-gray-900 text-white",
  blue: "bg-gradient-to-br from-sky-100 to-sky-200 text-sky-900",
  purple: "bg-gradient-to-br from-violet-100 to-pink-100 text-violet-900",
};

export default function Preview({ data, theme, setTheme }: Props) {
  const ref = useRef<HTMLDivElement | null>(null);

  const showTextOrPlaceholder = (value?: string, placeholder = "") =>
    value && value.trim() ? <span>{value}</span> : <span className="text-gray-400">{placeholder}</span>;

  // Download PDF — fit to A4 with margins to avoid clipping and control whitespace
  const downloadPDF = async () => {
    if (!ref.current) return;
    const node = ref.current;

    // ensure the node width equals rendered width
    const originalWidth = node.style.width;
    const originalHeight = node.style.height;

    const width = node.offsetWidth;
    const height = node.offsetHeight;

    node.style.width = `${width}px`;
    node.style.height = `${height}px`;

    // higher scale for crisp result
    const scale = Math.max(2, window.devicePixelRatio || 1.5);

    const canvas = await html2canvas(node, {
      scale,
      useCORS: true,
      allowTaint: true,
      scrollY: -window.scrollY,
      backgroundColor: null,
    });

    const imgData = canvas.toDataURL("image/png");

    node.style.width = originalWidth;
    node.style.height = originalHeight;

    // Create A4 PDF and place the image centered with margins
    const pdf = new jsPDF({
      unit: "pt",
      format: "a4",
      orientation: "portrait",
    });

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    const margin = 28; // pts, ~10mm margin

    // image dimensions in pts
    const pxToPt = (px: number) => (px * 72) / 96;
    const imgW = pdfWidth - margin * 2;
    const imgH = (pxToPt(canvas.height) * imgW) / pxToPt(canvas.width);

    // If image height exceeds available page height, scale down
    const availableH = pdfHeight - margin * 2;
    const finalImgH = imgH > availableH ? availableH : imgH;
    const finalImgW = (finalImgH * pxToPt(canvas.width)) / pxToPt(canvas.height);

    const x = (pdfWidth - finalImgW) / 2;
    const y = margin;

    pdf.addImage(imgData, "PNG", x, y, finalImgW, finalImgH, undefined, "FAST");

    const filename = (data.fullName && data.fullName.trim()) ? `${data.fullName}.pdf` : "resume.pdf";
    pdf.save(filename);
  };

  const hasSkills = (data.skills || []).some((s) => s && s.trim());
  const hasExperience = (data.experiences || []).some((e) => (e.title && e.title.trim()) || (e.company && e.company.trim()));
  const hasEducation = (data.educations || []).some((ed) => (ed.school && ed.school.trim()) || (ed.degree && ed.degree.trim()));
  const hasSummary = (data.summary && data.summary.trim());
  const hasContact = (data.contact && data.contact.trim());
  const hasCerts = (data.certifications || []).some((c) => c && c.trim());

  return (
    <div className="p-4 space-y-3">
      <div className="flex gap-2 items-center">
        <select
          value={theme}
          onChange={(e) => setTheme(e.target.value)}
          className="p-2 border rounded"
        >
          <option value="light">Light</option>
          <option value="dark">Dark</option>
          <option value="blue">Blue</option>
          <option value="purple">Purple</option>
        </select>

        <button
          onClick={downloadPDF}
          className="ml-auto px-4 py-2 bg-black text-white rounded"
        >
          Download PDF
        </button>
      </div>

      <div className="overflow-auto">
        <div
          ref={ref}
          id="resume-preview"
          className={`max-w-2xl mx-auto p-8 rounded shadow ${themeMap[theme]}`}
          style={{ minHeight: 300, boxSizing: "border-box" }}
        >
          {/* Header */}
          <header className="mb-4">
            <h1 className="text-3xl font-bold">
              {showTextOrPlaceholder(data.fullName, "Full name")}
            </h1>

            {data.title && data.title.trim() ? (
              <div className="text-sm opacity-80">{data.title}</div>
            ) : (
              <div className="text-sm text-gray-400">Professional title</div>
            )}

            {hasContact ? (
              <div className="mt-2 text-sm">{data.contact}</div>
            ) : (
              <div className="mt-2 text-sm text-gray-400">email | phone | linkedin</div>
            )}
          </header>

          {/* Summary */}
          {hasSummary && (
            <section className="mb-6">
              <h2 className="font-semibold mb-2">Summary</h2>
              <p className="text-sm leading-relaxed">{data.summary}</p>
            </section>
          )}

          {/* Skills */}
          {hasSkills && (
            <section className="mb-6">
              <h2 className="font-semibold mb-2">Skills</h2>
              <div className="flex flex-wrap gap-3 mt-2 ">
                {data.skills.map((s, i) =>
                  s && s.trim() ? (
                   <span
  key={i}
  className="text-sm border rounded bg-white/30 px-3"
  style={{
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    height: "26px",
    padding: "0 12px",
    paddingBottom: "16px",
    // lineHeight: "1",
    fontSize: "13px",
  }}
>
  {s}
</span>


                  ) : null
                )}
              </div>
            </section>
          )}

          {/* Certifications */}
          {hasCerts && (
            <section className="mb-6">
              <h2 className="font-semibold mb-2">Certifications</h2>
              <ul className="list-disc pl-5 text-sm">
                {data.certifications.map((c, i) => (c && c.trim() ? <li key={i}>{c}</li> : null))}
              </ul>
            </section>
          )}

          {/* Experience */}
          {hasExperience && (
            <section className="mb-6">
              <h2 className="font-semibold mb-2">Experience</h2>
              <div className="space-y-4 mt-2">
                {data.experiences.map((e) => {
                  const hasAny = (e.title && e.title.trim()) || (e.company && e.company.trim());
                  if (!hasAny) return null;
                  return (
                    <div key={e.id}>
                      <div className="flex justify-between items-baseline">
                        <h3 className="font-medium">
                          {(e.title && e.title.trim() ? e.title : "")}
                          {e.title && e.title.trim() && e.company && e.company.trim() ? " — " : ""}
                          {(e.company && e.company.trim() ? e.company : "")}
                        </h3>
                        <span className="text-sm opacity-80">
                          {(e.start || "")} {e.start && e.end ? " — " : ""} {(e.end || "")}
                        </span>
                      </div>
                      {e.description && e.description.trim() && (
                        <p className="text-sm mt-1 leading-relaxed">{e.description}</p>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Education */}
          {hasEducation && (
            <section className="mb-6">
              <h2 className="font-semibold mb-2">Education</h2>
              <div className="space-y-3">
                {data.educations.map((ed) => {
                  const any = (ed.school && ed.school.trim()) || (ed.degree && ed.degree.trim());
                  if (!any) return null;
                  return (
                    <div key={ed.id}>
                      <div className="flex justify-between items-baseline">
                        <div>
                          <div className="font-medium">
                            {ed.degree ? ed.degree : ""}{ed.degree && ed.school ? " — " : ""}{ed.school ? ed.school : ""}
                          </div>
                          {ed.notes && <div className="text-sm mt-1">{ed.notes}</div>}
                        </div>
                        <div className="text-sm opacity-80">
                          {(ed.start || "")} {ed.start && ed.end ? " — " : ""} {(ed.end || "")}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
