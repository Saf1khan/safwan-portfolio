import { ImageResponse } from "next/og";
import { getProjectBySlug, projectsData } from "@/lib/projects-data";

// Use a designed title card until a project has its own photography.
export function generateStaticParams() {
  return projectsData
    .filter(({ image }) => image.endsWith("/cover"))
    .map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return new Response(null, { status: 404 });

  return new ImageResponse(
    <div style={{
      display: "flex", flexDirection: "column", justifyContent: "space-between",
      width: "100%", height: "100%", padding: 80, background: "#171717",
      color: "#e7e7e7", fontSize: 34,
    }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <span>{project.category}</span>
        <span>{project.year}</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", width: 960 }}>
        <span style={{ fontSize: 106, lineHeight: 1.05, fontWeight: 700 }}>{project.title}</span>
        <span style={{ marginTop: 42 }}>{project.description}</span>
      </div>
      <div style={{ display: "flex", position: "absolute", right: 100, top: 200 }}>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} style={{
            width: 170, height: 480, marginLeft: -92, borderRadius: 240,
            border: "5px solid #d4f534", transform: "rotate(24deg)",
          }} />
        ))}
      </div>
    </div>,
    { width: 1600, height: 900 },
  );
}
