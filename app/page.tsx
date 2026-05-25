import Link from "next/link";
import { templates } from "@/lib/templates";

export default function HomePage() {
  return (
    <main className="container">
      <h1 className="section-title">Carousel Builder</h1>
      <p className="muted">Pick a template, write your content, choose number of slides, and download ZIP.</p>
      <div className="grid" style={{ marginTop: 20 }}>
        {templates.map((template) => (
          <Link key={template.id} href={`/editor/${template.id}`} className="card">
            <div className="slide" style={{ width: "100%", background: template.gradient }}>
              <div>
                <div className="small">Template</div>
                <h3>{template.name}</h3>
              </div>
              <div style={{ color: template.accent }}>{template.description}</div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
