import { notFound } from "next/navigation";
import { hasLocale } from "../../../../../dictionary";
import { requireMember } from "../../../../../auth";
import { sql, type Post } from "../../../../blog/db";
import Editor from "./editor";

export default async function Page({ params }: PageProps<"/[lang]/panel/blog/[id]">) {
  const { lang, id } = await params;
  if (!hasLocale(lang)) notFound();
  await requireMember(lang);
  let post: Post | undefined;
  if (id !== "nuevo") {
    if (!/^\d+$/.test(id)) notFound();
    post = (await sql()`select * from posts where id = ${Number(id)}`)[0] as Post | undefined;
    if (!post) notFound();
  }
  return (
    <>
      <h1 className="text-4xl">{post ? "Editar entrada" : "Nueva entrada"}</h1>
      <Editor panelLang={lang} post={post} />
    </>
  );
}
