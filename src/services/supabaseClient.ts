
import { createClient, SupabaseClient } from '@supabase/supabase-js';

const uplinkUrl = import.meta.env.VITE_GRID_UPLINK_URL?.trim();
const accessToken = import.meta.env.VITE_GRID_ACCESS_TOKEN?.trim();

let client: any;

const isValidUrl = (url?: string) => {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
};

if (isValidUrl(uplinkUrl) && accessToken) {
  try {
    client = createClient(uplinkUrl!, accessToken);
  } catch (err) {
    console.warn("--> [WARNING]: FAILED TO INITIALIZE SUPABASE CLIENT. PERSISTENCE OFFLINE.", err);
  }
} else {
  console.warn("--> [WARNING]: GRID_UPLINK_NOT_CONFIGURED. PERSISTENCE OFFLINE.");
}

if (!client) {
  const mockQueryBuilder = {
    select: () => mockQueryBuilder,
    insert: async () => ({ data: null, error: new Error('Offline mode') }),
    order: () => mockQueryBuilder,
    limit: async () => ({ data: [], error: new Error('Offline mode') }),
    eq: () => mockQueryBuilder,
    single: async () => ({ data: null, error: new Error('Offline mode') }),
  };

  client = {
    from: () => mockQueryBuilder,
  };
}

export const supabase = client as SupabaseClient;