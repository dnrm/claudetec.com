"use client";
import { useActionState, useRef, useState } from "react";
import Markdown from "../../../../blog/markdown";
import type { Post } from "../../../../blog/db";
import { slugify } from "../../../slug";
import { deletePost, savePost, uploadImage } from "../actions";

const field = "mt-1 w-full rounded-xl border border-foreground/25 bg-background px-4 py-3";
const btn = "rounded-full px-5 py-3 font-sans font-medium disabled:opacity-60";

export default function Editor({ panelLang, post }: { panelLang: string; post?: Post }) {
  const [state, action, pending] = useActionState(savePost.bind(null, panelLang), null);
  const [title, setTitle] = useState(post?.title ?? "");
  const [slug, setSlug] = useState(post?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(!!post);
  const [cover, setCover] = useState(post?.cover_url ?? "");
  const [body, setBody] = useState(post?.body ?? "");
  const [tab, setTab] = useState<"write" | "preview">("write");
  const [uploadMsg, setUploadMsg] = useState("");
  const area = useRef<HTMLTextAreaElement>(null);

  async function upload(file: File, forCover: boolean) {
    setUploadMsg("Subiendo…");
    const fd = new FormData();
    fd.set("file", file);
    const res = await uploadImage(panelLang, fd);
    if (!res.url) return setUploadMsg(res.error ?? "Error al subir.");
    setUploadMsg("");
    if (forCover) return setCover(res.url);
    const el = area.current;
    const at = el?.selectionStart ?? body.length;
    const md = `![${file.name.replace(/\.\w+$/, "")}](${res.url})`;
    setBody(body.slice(0, at) + md + body.slice(el?.selectionEnd ?? at));
  }

  return (
    <form action={action} className="mt-8 grid gap-5">
      {post && <input type="hidden" name="id" value={post.id} />}
      <div className="grid gap-5 sm:grid-cols-[1fr_8rem]">
        <label className="block text-sm font-medium">
          Título
          <input
            name="title"
            required
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (!slugTouched) setSlug(slugify(e.target.value));
            }}
            className={field}
          />
        </label>
        <label className="block text-sm font-medium">
          Idioma
          <select name="lang" defaultValue={post?.lang ?? "es"} className={field}>
            <option value="es">Español</option>
            <option value="en">English</option>
          </select>
        </label>
      </div>
      <label className="block text-sm font-medium">
        Enlace (/blog/…)
        <input
          name="slug"
          value={slug}
          onChange={(e) => {
            setSlug(slugify(e.target.value));
            setSlugTouched(true);
          }}
          className={field}
        />
      </label>
      <label className="block text-sm font-medium">
        Descripción (resumen para el índice y redes)
        <input name="description" defaultValue={post?.description} className={field} />
      </label>

      <div>
        <label className="block text-sm font-medium">
          Portada
          <input name="cover_url" value={cover} onChange={(e) => setCover(e.target.value)} placeholder="https://…" className={field} />
        </label>
        <label className="mt-2 inline-block cursor-pointer font-sans text-sm font-medium text-accent-ink underline underline-offset-4">
          Subir portada
          <input type="file" accept="image/png,image/jpeg,image/webp,image/gif" className="sr-only" onChange={(e) => e.target.files?.[0] && upload(e.target.files[0], true)} />
        </label>
      </div>

      <div>
        <div className="flex items-center gap-4 font-sans text-sm font-medium">
          <div role="tablist" className="flex gap-1 rounded-full bg-card p-1">
            {(["write", "preview"] as const).map((t) => (
              <button key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`rounded-full px-4 py-1.5 ${tab === t ? "bg-foreground text-background" : ""}`}>
                {t === "write" ? "Escribir" : "Vista previa"}
              </button>
            ))}
          </div>
          <label className="cursor-pointer text-accent-ink underline underline-offset-4">
            Insertar imagen
            <input type="file" accept="image/png,image/jpeg,image/webp,image/gif" className="sr-only" onChange={(e) => e.target.files?.[0] && upload(e.target.files[0], false)} />
          </label>
          <span aria-live="polite" className="text-foreground/60">{uploadMsg}</span>
        </div>
        {/* Textarea stays mounted (hidden) so the form always submits the body. */}
        <textarea
          ref={area}
          name="body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={24}
          aria-label="Contenido en Markdown"
          placeholder={"# Título\n\nTexto con **negritas**, [enlaces](https://…), listas, tablas, - [ ] tareas…"}
          className={`${field} font-mono text-sm ${tab === "write" ? "" : "hidden"}`}
        />
        {tab === "preview" && (
          <div className="mt-1 min-h-48 rounded-xl border border-foreground/15 p-6">
            {body.trim() ? <Markdown>{body}</Markdown> : <p className="text-foreground/60">Nada que mostrar todavía.</p>}
          </div>
        )}
        <p className="mt-2 text-sm text-foreground/60">Markdown de GitHub: tablas, tareas, tachado, notas al pie. No se admite HTML.</p>
      </div>

      <p aria-live="polite" className="text-sm text-red-700">{state?.error}</p>
      <div className="flex flex-wrap gap-3">
        <button name="intent" value="draft" disabled={pending} className={`${btn} border border-foreground/30`}>{post?.published_at ? "Despublicar" : "Guardar borrador"}</button>
        <button name="intent" value="publish" disabled={pending} className={`${btn} bg-foreground text-background hover:bg-accent hover:text-foreground`}>
          {post?.published_at ? "Guardar y mantener publicado" : "Publicar"}
        </button>
        {post && (
          <button
            type="submit"
            formAction={async () => {
              if (confirm("¿Eliminar esta entrada?")) await deletePost(panelLang, post.id);
            }}
            className={`${btn} ml-auto text-red-700 underline underline-offset-4`}
          >
            Eliminar
          </button>
        )}
      </div>
    </form>
  );
}
