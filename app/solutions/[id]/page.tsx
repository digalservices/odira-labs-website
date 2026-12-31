import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SolutionSection from "@/components/SolutionSection";
import DroneDemo from "@/components/demos/DroneDemo";
import ErpDemo from "@/components/demos/ErpDemo";
import IotDemo from "@/components/demos/IotDemo";
import SafetyDemo from "@/components/demos/SafetyDemo";
import { solutions, videos } from "@/lib/site";

const demos = {
  drone: <DroneDemo />,
  erp: <ErpDemo />,
  iot: <IotDemo />,
  safety: <SafetyDemo />,
};

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return solutions.map((s) => ({ id: s.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const s = solutions.find((x) => x.id === id);
  if (!s) return {};
  return {
    title: s.title,
    description: s.short,
    alternates: { canonical: `/solutions/${s.id}` },
  };
}

export default async function SolutionPage({ params }: Props) {
  const { id } = await params;
  const s = solutions.find((x) => x.id === id);
  if (!s) notFound();
  return (
    <SolutionSection
      key={s.id}
      solution={s}
      video={videos[s.id]}
      demo={demos[s.id]}
    />
  );
}
