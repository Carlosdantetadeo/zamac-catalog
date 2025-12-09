
import { createClient } from '@supabase/supabase-js';
import { MOCK_DB } from '../constants';
import { ArticuloZamac, EmpresaInfo, VideoContenido } from '../types';

// Use environment variables or hardcoded fallback
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || "https://apvrykblocmetfmmtpug.supabase.co";
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFwdnJ5a2Jsb2NtZXRmbW10cHVnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ5NzE4MDIsImV4cCI6MjA4MDU0NzgwMn0.MGI6BtiYQRcxyCdWd8i62YT2EhWp55MgWbtpaBtnLds";

// Fallback for types if env vars are missing to avoid crashing immediately, though auth will fail
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

const BUCKET_NAME = 'ZAMAK';
const STORAGE_BASE_URL = `${SUPABASE_URL}/storage/v1/object/public/${BUCKET_NAME}`;

export const getEmpresaInfo = async (): Promise<EmpresaInfo> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(MOCK_DB.empresa_info), 300);
  });
};

export const getVideoContenido = async (): Promise<VideoContenido> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(MOCK_DB.video_contenido), 300);
  });
};

export const getArticulos = async (): Promise<ArticuloZamac[]> => {
  try {
    // Select from table 'articulos_zamac'
    const { data, error } = await supabase
      .from('articulos_zamac')
      .select('id, nombre_articulo, sku, categoria, foto_url, descripcion');

    if (error) {
      console.error("Error fetching articulos_zamac:", error);
      throw error;
    }

    if (!data) return [];

    // Generic Map with null check
    const mapped = data.map((item: any) => {
      const cleanFilename = item.foto_url?.trim();
      if (!cleanFilename) return null;

      const cleanCategory = item.categoria?.trim();

      // Fix: Map singular DB categories to Plural Bucket Folders
      const folderMap: Record<string, string> = {
        'JALADOR': 'JALADORES',
        'BOTON': 'BOTONES',
        'HEBILLA': 'HEBILLAS',
        'REMACHE': 'REMACHES'
      };

      const bucketFolder = folderMap[cleanCategory] || cleanCategory;
      const safeFilename = encodeURIComponent(cleanFilename);
      const fullImageUrl = `${STORAGE_BASE_URL}/${bucketFolder}/${safeFilename}`;

      return {
        id: item.id,
        sku: item.sku,
        nombre_articulo: item.nombre_articulo,
        categoria: bucketFolder,
        foto_url: fullImageUrl,
        descripcion: item.descripcion
      };
    });

    return mapped.filter((item: any) => item !== null && item.foto_url);

  } catch (error) {
    console.error("Supabase fetch failed, using mock data for fallback (might differ in structure):", error);
    // You might want to adapt mock data to new structure or return empty
    return [];
  }
};

export const getArticuloById = async (id: string): Promise<ArticuloZamac | undefined> => {
  const articulos = await getArticulos();
  return articulos.find(item => item.id.toString() === id.toString());
};