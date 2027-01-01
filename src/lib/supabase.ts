import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { GuestbookEntry, RsvpPayload } from '../types/wedding';
import { WEDDING } from '../data/wedding';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(
  SUPABASE_URL &&
    SUPABASE_ANON_KEY &&
    !SUPABASE_URL.includes('your-project-id') &&
    !SUPABASE_ANON_KEY.includes('your-supabase-anon-key')
);

let client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient | null {
  if (!isSupabaseConfigured) return null;
  if (!client && SUPABASE_URL && SUPABASE_ANON_KEY) {
    client = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  }
  return client;
}

const LOCAL_GUESTBOOK_KEY = 'wedding_guestbook_v1';
const LOCAL_RSVP_KEY = 'wedding_rsvp_v1';

// -------------------- GUESTBOOK --------------------

export async function fetchGuestbook(): Promise<GuestbookEntry[]> {
  const sb = getSupabase();
  if (sb) {
    const { data, error } = await sb
      .from('guestbook_entries')
      .select('id, writer, message, color, created_at')
      .order('created_at', { ascending: false })
      .limit(60);

    if (!error && data) {
      return data as GuestbookEntry[];
    }
  }

  try {
    const raw = localStorage.getItem(LOCAL_GUESTBOOK_KEY);
    if (raw) {
      return JSON.parse(raw) as GuestbookEntry[];
    }
  } catch {
    // ignore storage errors
  }
  return WEDDING.guestbook.sampleEntries;
}

export async function createGuestbookEntry(input: {
  writer: string;
  password: string;
  message: string;
  color: GuestbookEntry['color'];
}): Promise<GuestbookEntry> {
  const sb = getSupabase();
  if (sb) {
    const { data, error } = await sb.rpc('create_guestbook_entry', {
      p_writer: input.writer.trim(),
      p_password: input.password.trim(),
      p_message: input.message.trim(),
      p_color: input.color,
    });

    if (!error && data) {
      return data as GuestbookEntry;
    }

    // Fallback direct insert if RPC not installed yet
    const { data: inserted, error: insertErr } = await sb
      .from('guestbook_entries')
      .insert({
        writer: input.writer.trim(),
        password_hash: input.password.trim(),
        message: input.message.trim(),
        color: input.color,
      })
      .select('id, writer, message, color, created_at')
      .single();

    if (insertErr) throw new Error(insertErr.message);
    return inserted as GuestbookEntry;
  }

  // Local demo fallback
  const entry: GuestbookEntry = {
    id: `local-${Date.now()}`,
    writer: input.writer.trim(),
    message: input.message.trim(),
    color: input.color,
    created_at: new Date().toISOString(),
  };
  const existing = await fetchGuestbook();
  const next = [entry, ...existing];
  try {
    localStorage.setItem(LOCAL_GUESTBOOK_KEY, JSON.stringify(next));
    localStorage.setItem(`gb_pw_${entry.id}`, input.password.trim());
  } catch {
    // ignore
  }
  return entry;
}

export async function deleteGuestbookEntry(id: string, password: string): Promise<boolean> {
  const sb = getSupabase();
  if (sb) {
    const { data, error } = await sb.rpc('delete_guestbook_entry', {
      p_id: id,
      p_password: password.trim(),
    });
    if (error) throw new Error(error.message);
    return Boolean(data);
  }

  const savedPw = localStorage.getItem(`gb_pw_${id}`);
  if (savedPw && savedPw !== password.trim()) {
    return false;
  }
  if (!savedPw && id.startsWith('sample-')) {
    return false;
  }
  const existing = await fetchGuestbook();
  const next = existing.filter((e) => e.id !== id);
  localStorage.setItem(LOCAL_GUESTBOOK_KEY, JSON.stringify(next));
  return true;
}

// -------------------- RSVP --------------------

export async function submitRsvp(payload: RsvpPayload): Promise<{ savedTo: 'supabase' | 'local' }> {
  const sb = getSupabase();
  if (sb) {
    const { error } = await sb.from('rsvp_responses').insert({
      side: payload.side,
      attendance: payload.attendance,
      name: payload.name.trim(),
      phone: payload.phone.trim(),
      companions: payload.companions,
      meal: payload.meal,
      memo: payload.memo.trim(),
    });
    if (error) throw new Error(error.message);
    return { savedTo: 'supabase' };
  }

  try {
    const raw = localStorage.getItem(LOCAL_RSVP_KEY);
    const list = raw ? (JSON.parse(raw) as unknown[]) : [];
    list.push({ ...payload, created_at: new Date().toISOString() });
    localStorage.setItem(LOCAL_RSVP_KEY, JSON.stringify(list));
  } catch {
    // ignore
  }
  return { savedTo: 'local' };
}

// -------------------- GUEST SNAP UPLOAD --------------------

export async function uploadGuestSnap(
  file: File,
  uploaderName: string
): Promise<{ savedTo: 'supabase' | 'local'; previewUrl: string }> {
  const sb = getSupabase();
  if (sb) {
    const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
    const safeName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const path = `uploads/${safeName}`;

    const { error: uploadError } = await sb.storage
      .from('wedding-snaps')
      .upload(path, file, { cacheControl: '3600', upsert: false });

    if (uploadError) throw new Error(uploadError.message);

    const { data: urlData } = sb.storage.from('wedding-snaps').getPublicUrl(path);

    await sb.from('snap_uploads').insert({
      uploader_name: uploaderName.trim() || '하객',
      storage_path: path,
      public_url: urlData.publicUrl,
    });

    return { savedTo: 'supabase', previewUrl: urlData.publicUrl };
  }

  return {
    savedTo: 'local',
    previewUrl: URL.createObjectURL(file),
  };
}
