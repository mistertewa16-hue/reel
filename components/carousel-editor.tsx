"use client";

import { useMemo, useRef, useState } from "react";
import { toPng } from "html-to-image";
import JSZip from "jszip";
import { saveAs } from "file-saver";
import { Template } from "@/lib/templates";

type Props = { template: Template };

const formats = {
  instagram_square: { label: "Instagram Square (1080×1080)", width: 1080, height: 1080 },
  instagram_portrait: { label: "Instagram Portrait (1080×1350)", width: 1080, height: 1350 },
  linkedin_landscape: { label: "LinkedIn Landscape (1200×627)", width: 1200, height: 627 }
} as const;

type FormatKey = keyof typeof formats;

export default function CarouselEditor({ template }: Props) {
  const [title, setTitle] = useState("How to Grow on Social Media");
  const [subtitle, setSubtitle] = useState("5 simple steps that work");
  const [cta, setCta] = useState("Follow for more tips");
  const [slidesCount, setSlidesCount] = useState(5);
  const [format, setFormat] = useState<FormatKey>("instagram_square");
  const [bullets, setBullets] = useState("Find one niche\nUse hooks\nTeach one idea per post\nUse strong CTA\nStay consistent");
  const [loading, setLoading] = useState(false);

  const points = useMemo(() => bullets.split("\n").map((x) => x.trim()).filter(Boolean), [bullets]);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const selectedFormat = formats[format];
  const previewRatio = `${selectedFormat.width} / ${selectedFormat.height}`;

  const slides = useMemo(() => {
    const data: { heading: string; content: string; footer: string }[] = [];
    data.push({ heading: title, content: subtitle, footer: "Slide 1" });
    for (let i = 2; i <= slidesCount - 1; i++) {
      const text = points[i - 2] ?? `Point ${i - 1}`;
      data.push({ heading: `Step ${i - 1}`, content: text, footer: `Slide ${i}` });
    }
    if (slidesCount > 1) data.push({ heading: "Your Turn", content: cta, footer: `Slide ${slidesCount}` });
    return data.slice(0, slidesCount);
  }, [title, subtitle, cta, slidesCount, points]);

  async function downloadZip() {
    setLoading(true);
    try {
      const zip = new JSZip();
      for (let i = 0; i < slides.length; i++) {
        const node = slideRefs.current[i];
        if (!node) continue;
        const dataUrl = await toPng(node, {
          cacheBust: true,
          width: selectedFormat.width,
          height: selectedFormat.height,
          pixelRatio: 1
        });
        const base64 = dataUrl.split(",")[1];
        zip.file(`slide-${i + 1}.png`, base64, { base64: true });
      }
      zip.file("captions.txt", `${title}\n\n${points.map((p, i) => `${i + 1}. ${p}`).join("\n")}\n\n${cta}`);
      const blob = await zip.generateAsync({ type: "blob" });
      saveAs(blob, `carousel-${template.id}.zip`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="layout">
      <section className="card">
        <h2 style={{ marginTop: 0 }}>Content</h2>
        <div style={{ marginBottom: 12 }}><label>Title</label><input className="input" value={title} onChange={(e) => setTitle(e.target.value)} /></div>
        <div style={{ marginBottom: 12 }}><label>Subtitle</label><input className="input" value={subtitle} onChange={(e) => setSubtitle(e.target.value)} /></div>
        <div style={{ marginBottom: 12 }}><label>Bullet points (one per line)</label><textarea rows={6} value={bullets} onChange={(e) => setBullets(e.target.value)} /></div>
        <div style={{ marginBottom: 12 }}><label>Final CTA</label><input className="input" value={cta} onChange={(e) => setCta(e.target.value)} /></div>
        <div style={{ marginBottom: 16 }}><label>Number of slides (3-12)</label><input className="input" type="number" min={3} max={12} value={slidesCount} onChange={(e) => setSlidesCount(Math.max(3, Math.min(12, Number(e.target.value) || 3)))} /></div>
        <div style={{ marginBottom: 16 }}>
          <label>Export format</label>
          <select className="input" value={format} onChange={(e) => setFormat(e.target.value as FormatKey)}>
            {Object.entries(formats).map(([key, value]) => (
              <option key={key} value={key}>{value.label}</option>
            ))}
          </select>
        </div>
        <button className="btn" onClick={downloadZip} disabled={loading}>{loading ? "Generating ZIP..." : "Download ZIP"}</button>
      </section>

      <section className="card">
        <h2 style={{ marginTop: 0 }}>Preview — {template.name}</h2>
        <div className="preview-wrap">
          {slides.map((slide, i) => (
            <div key={i} ref={(el) => { slideRefs.current[i] = el; }} className="slide" style={{ background: template.gradient, ["--slide-ratio" as string]: previewRatio }}>
              <div>
                <div className="small" style={{ color: template.accent }}>{slide.footer}</div>
                <h3 style={{ marginBottom: 6 }}>{slide.heading}</h3>
                <p style={{ marginTop: 0 }}>{slide.content}</p>
              </div>
              <div className="small" style={{ color: template.accent }}>carouselbuilder.app</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
