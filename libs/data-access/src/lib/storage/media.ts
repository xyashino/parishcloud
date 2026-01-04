/**
 * Supabase Storage Utilities for Media Files
 */

import { supabase } from '../supabase/client';

const STORAGE_BUCKET = 'parish-media';

/**
 * Upload a media file to Supabase Storage
 */
export async function uploadMedia(
  file: File,
  parishId: string,
  path: string
): Promise<string> {
  const filePath = `${parishId}/${path}`;

  const { data, error } = await supabase.storage
    .from(STORAGE_BUCKET)
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: false,
    });

  if (error) {
    throw error;
  }

  // Get public URL
  const {
    data: { publicUrl },
  } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(data.path);

  return publicUrl;
}

/**
 * Delete a media file from Supabase Storage
 */
export async function deleteMedia(parishId: string, path: string): Promise<void> {
  const filePath = `${parishId}/${path}`;

  const { error } = await supabase.storage
    .from(STORAGE_BUCKET)
    .remove([filePath]);

  if (error) {
    throw error;
  }
}
