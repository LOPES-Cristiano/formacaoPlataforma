import { redirect } from "next/navigation";

export default async function NovaAulaPage({
  params,
}: {
  params: Promise<{ exercicio: string }>;
}) {
  const { exercicio } = await params;
  redirect(`/trilha/introducao/${exercicio}`);
}
