"use server";
import { randomUUID } from "node:crypto";
import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { hasLocale } from "../../../../dictionary";
import { requireMember } from "../../../../auth";
import { sql } from "../../../blog/db";
import { slugify } from "../../slug";

const IMAGE_TYPES: Record<string, string> = { "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp", "image/gif": "gif" };
const MAX_IMAGE = 5 * 1024 * 1024;

export type SaveState = { error?: string } | null;

// Index and post pages are static: refresh them after any change.
const refresh = (lang: string, slug: string) => {
  revalidatePath(`/${lang}/blog`);
  revalidatePath(`/${lang}/blog/${slug}`);
  revalidatePath("/sitemap.xml");
};

export async function savePost(panelLang: string, _prev: SaveState, form: FormData): Promise<SaveState> {
  const email = await requireMember(panelLang);
  const id = Number(form.get("id")) || null;
  const lang = String(form.get("lang"));
  const title = String(form.get("title") ?? "").trim();
  const slug = slugify(String(form.get("slug") || title));
  const intent = String(form.get("intent")); // "draft" | "publish"
  if (!hasLocale(lang)) return { error: "Elige un idioma." };
  if (!title || !slug) return { error: "Falta el título." };
  const description = String(form.get("description") ?? "").trim();
  const cover = String(form.get("cover_url") ?? "").trim() || null;
  const body = String(form.get("body") ?? "");
  const db = sql();
  try {
    if (id) {
      // Keep the original publish date when re-saving a published post.
      await db`update posts set slug = ${slug}, lang = ${lang}, title = ${title}, description = ${description}, cover_url = ${cover}, body = ${body},
        published_at = case when ${intent} = 'publish' then coalesce(published_at, now()) else null end, updated_at = now() where id = ${id}`;
    } else {
      await db`insert into posts (slug, lang, title, description, cover_url, body, author_email, published_at)
        values (${slug}, ${lang}, ${title}, ${description}, ${cover}, ${body}, ${email}, ${intent === "publish" ? new Date().toISOString() : null})`;
    }
  } catch (e) {
    if ((e as { code?: string }).code === "23505") return { error: "Ya existe una entrada con ese enlace en ese idioma." };
    return { error: "No se pudo guardar. Inténtalo de nuevo." };
  }
  refresh(lang, slug);
  redirect(`/${panelLang}/panel/blog`);
}

export async function deletePost(panelLang: string, id: number) {
  await requireMember(panelLang);
  const [post] = await sql()`delete from posts where id = ${id} returning lang, slug`;
  if (post) refresh(post.lang, post.slug);
  redirect(`/${panelLang}/panel/blog`);
}

// Returns the public URL of the uploaded image (bucket is public_read).
export async function uploadImage(panelLang: string, form: FormData): Promise<{ url?: string; error?: string }> {
  await requireMember(panelLang);
  const file = form.get("file");
  if (!(file instanceof File) || !IMAGE_TYPES[file.type]) return { error: "Usa PNG, JPG, WebP o GIF." };
  if (file.size > MAX_IMAGE) return { error: "La imagen pesa más de 5 MB." };
  const key = `${randomUUID()}.${IMAGE_TYPES[file.type]}`;
  try {
    // Credentials, endpoint and region come from the AWS_* env vars Neon injects. Path-style is required.
    await new S3Client({ forcePathStyle: true }).send(
      new PutObjectCommand({
        Bucket: "blog",
        Key: key,
        Body: Buffer.from(await file.arrayBuffer()),
        ContentType: file.type,
        CacheControl: "public, max-age=31536000, immutable",
      }),
    );
  } catch {
    return { error: "No se pudo subir la imagen." };
  }
  return { url: `${process.env.AWS_ENDPOINT_URL_S3}/blog/${key}` };
}
