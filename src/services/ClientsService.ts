import { isSupabaseConfigured, supabase } from '../config/supabase';
import type { Client } from '../interfaces/Client';

export const ClientsService = {
  async getAll(): Promise<Client[]> {
    if (!isSupabaseConfigured) {
      throw new Error(
        'Configura VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY en tu archivo .env para cargar los clientes.',
      );
    }

    const { data, error } = await supabase
      .from('clients')
      .select('id, name, email, phone')
      .order('id', { ascending: true });

    if (error) {
      throw new Error(`Error al obtener los clientes: ${error.message}`);
    }

    return (data as Client[]) ?? [];
  },

  async create(client: Omit<Client, 'id'>): Promise<Client> {
    if (!isSupabaseConfigured) {
      throw new Error(
        'Configura VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY en tu archivo .env para insertar clientes.',
      );
    }

    const { data, error } = await supabase
      .from('clients')
      .insert([
        {
          name: client.name.trim(),
          email: client.email.trim(),
          phone: client.phone.trim(),
        },
      ])
      .select('id, name, email, phone')
      .single();

    if (error) {
      throw new Error(`Error al insertar el cliente: ${error.message}`);
    }

    return data as Client;
  },

  async remove(id: number): Promise<void> {
    if (!isSupabaseConfigured) {
      throw new Error('Supabase no está configurado.');
    }

    const { error } = await supabase.from('clients').delete().eq('id', id);

    if (error) {
      throw new Error(`Error al eliminar el cliente: ${error.message}`);
    }
  },
};
