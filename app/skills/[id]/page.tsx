import { Suspense } from "react";
import { getSkills } from "./../SKILLS";
import { notFound } from "next/navigation";
import SkillLoading from "./loading";

export default function SkillsDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<SkillLoading/>}>
      <SkillDetails params={params} />
    </Suspense>
  );
}

async function SkillDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const skills = await getSkills();
  const skill = skills.find((skill) => skill.id === id);

  if (!skill) {
    notFound();
  }

  return (
    <article className="max-w-md mx-auto p-4 flex flex-col gap-4">
      <p>{skill?.name}</p>
      <p>{skill?.description}</p>
      <p>{skill?.category}</p>
      <p>{skill?.createdAt}</p>
      <p>{skill?.updatedAt}</p>
    </article>
  );
}
