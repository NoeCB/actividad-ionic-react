import type { SupabaseClient } from '@supabase/supabase-js';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase: SupabaseClient = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-anon-key',
);

export interface ConnectionCheckResult {
  ok: boolean;
  message: string;
  url: string;
  recordsCount?: number;
  error?: string;
}

export async function verifySupabaseConnection(): Promise<ConnectionCheckResult> {
  if (!isSupabaseConfigured) {
    const result: ConnectionCheckResult = {
      ok: false,
      message: 'Variables de entorno VITE_SUPABASE_URL o VITE_SUPABASE_ANON_KEY no configuradas.',
      url: supabaseUrl ?? 'No definida',
      error: 'Faltan variables de entorno en .env',
    };
    console.warn('Supabase no configurado:', result);
    return result;
  }

  try {
    const { data, error } = await supabase.from('clients').select('*');

    if (error) {
      const result: ConnectionCheckResult = {
        ok: false,
        message: 'Error al conectar con Supabase',
        url: supabaseUrl ?? '',
        error: error.message,
      };
      console.error('Error en la conexión con Supabase:', result);
      return result;
    }

    const connectionInfo = {
      estado: 'Conexión correcta',
      url: supabaseUrl,
      tabla: 'clients',
      totalRegistros: data?.length ?? 0,
      datos: data,
      clienteSupabase: supabase,
    };

    console.log('Conexión correcta con Supabase:', connectionInfo);

    return {
      ok: true,
      message: 'Conexión correcta',
      url: supabaseUrl ?? '',
      recordsCount: data?.length ?? 0,
    };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Error desconocido';
    const result: ConnectionCheckResult = {
      ok: false,
      message: 'Excepción al conectar con Supabase',
      url: supabaseUrl ?? '',
      error: errorMessage,
    };
    console.error('Excepción en la conexión con Supabase:', result);
    return result;
  }
}
