import { notFound } from "next/navigation";
import { DetailTerminal } from "../components/detail-terminal";
import { menuItems } from "../content";

type Params = {
  slug: string;
};

export function generateStaticParams() {
  return menuItems.map((item) => ({ slug: item.slug }));
}

export default async function SectionPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const current = menuItems.find((item) => item.slug === slug);

  if (!current) {
    notFound();
  }

  return (
    <DetailTerminal
      title={current.title}
      view={current.view}
      nanoLines={current.nanoLines}
      nanoTitle={current.nanoTitle}
      bootLines={current.bootLines}
    />
  );
}
