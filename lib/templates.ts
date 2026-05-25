export type Template = {
  id: string;
  name: string;
  description: string;
  gradient: string;
  accent: string;
};

export const templates: Template[] = [
  { id: "midnight", name: "Midnight Pro", description: "Dark + electric", gradient: "linear-gradient(140deg,#0f172a,#1d4ed8)", accent: "#93c5fd" },
  { id: "sunset", name: "Sunset Bold", description: "Warm and vibrant", gradient: "linear-gradient(140deg,#7c2d12,#ea580c)", accent: "#fed7aa" },
  { id: "mint", name: "Mint Minimal", description: "Clean and modern", gradient: "linear-gradient(140deg,#064e3b,#10b981)", accent: "#bbf7d0" },
  { id: "violet", name: "Violet Premium", description: "Elegant creator", gradient: "linear-gradient(140deg,#4c1d95,#8b5cf6)", accent: "#ddd6fe" },
  { id: "rose", name: "Rose Studio", description: "Soft brand style", gradient: "linear-gradient(140deg,#881337,#e11d48)", accent: "#fecdd3" },
  { id: "sky", name: "Sky Growth", description: "Business clean", gradient: "linear-gradient(140deg,#075985,#38bdf8)", accent: "#bae6fd" }
];

export function getTemplate(templateId: string) {
  return templates.find((t) => t.id === templateId) ?? templates[0];
}
