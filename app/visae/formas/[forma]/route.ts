import { STUDY_ART, browStrokes, browStudies } from "@/components/visae/art";

// Las ilustraciones de formas se sirven como archivos SVG estáticos: así no
// viajan dentro del HTML (ni dos veces, en el payload de React) y el navegador
// las carga solo cuando el carrusel se acerca a la pantalla.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return browStudies.map(({ slug }) => ({ forma: slug }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ forma: string }> }) {
  const { forma } = await params;
  const study = browStudies.find(({ slug }) => slug === forma);
  if (!study) return new Response("No encontrada", { status: 404 });

  const { viewBox, width, height, count, ink } = STUDY_ART;
  const hairs = browStrokes(study.shape, count, 1, study.seed).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" width="${width}" height="${height}"><path fill="${ink}" d="${hairs}"/></svg>`;

  return new Response(svg, {
    headers: { "Content-Type": "image/svg+xml; charset=utf-8" },
  });
}
