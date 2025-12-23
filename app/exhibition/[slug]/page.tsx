import DetailClient from "./DetailClient";

export default async function ExhibitionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <DetailClient slug={slug} />;
}
