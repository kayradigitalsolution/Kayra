"use client";

import { createClient } from "@/lib/supabase/client";

export const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif", "image/gif"];
export const FILE_TYPES = [...IMAGE_TYPES, "application/pdf"];
export const MAX_BYTES = 10 * 1024 * 1024;

export type MediaItem = { id: string; url: string; path: string; file_name: string; mime_type: string; size_bytes: number; alt: string | null; folder: string; created_at: string };

/**
 * Uploads a file to the `media` bucket as the signed-in admin and records it in
 * the media library. Storage policies + RLS reject anyone who is not an admin.
 */
export async function uploadMedia(file: File, folder: "library" | "portfolio" | "blog", allowed = IMAGE_TYPES): Promise<MediaItem> {
  if (!allowed.includes(file.type)) throw new Error(`${file.name}: unsupported file type. Allowed: ${allowed.map((t) => t.split("/")[1]).join(", ")}.`);
  if (file.size > MAX_BYTES) throw new Error(`${file.name}: file is larger than 10 MB.`);

  const supabase = createClient();
  const now = new Date();
  const safeName = file.name.toLowerCase().replace(/[^a-z0-9.]+/g, "-").replace(/^-+|-+$/g, "").slice(-80) || "file";
  const path = `${folder}/${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, "0")}/${crypto.randomUUID()}-${safeName}`;

  const { error: upErr } = await supabase.storage.from("media").upload(path, file, { contentType: file.type, cacheControl: "31536000", upsert: false });
  if (upErr) throw new Error(`${file.name}: upload failed — ${upErr.message}`);

  const { data: pub } = supabase.storage.from("media").getPublicUrl(path);
  const { data, error } = await supabase
    .from("media")
    .insert({ path, url: pub.publicUrl, file_name: file.name.slice(0, 200), mime_type: file.type, size_bytes: file.size, folder })
    .select("id,url,path,file_name,mime_type,size_bytes,alt,folder,created_at")
    .single<MediaItem>();
  if (error) {
    await supabase.storage.from("media").remove([path]);
    throw new Error(`${file.name}: could not save to media library — ${error.message}`);
  }
  return data;
}

export function formatBytes(n: number) {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(0)} KB`;
  return `${(n / 1024 / 1024).toFixed(1)} MB`;
}
