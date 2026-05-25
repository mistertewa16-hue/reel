import Link from "next/link";
import CarouselEditor from "@/components/carousel-editor";
import { getTemplate } from "@/lib/templates";

export default async function EditorPage({ params }: { params: Promise<{ templateId: string }> }) {
  const { templateId } = await params;
  const template = getTemplate(templateId);

  return (
    <main className="container">
      <Link href="/" className="muted">← Back to templates</Link>
      <h1 className="section-title" style={{ marginTop: 10 }}>Build your carousel</h1>
      <CarouselEditor template={template} />
    </main>
  );
}
