export interface EmpresaInfo {
  titulo: string;
  descripcion: string;
  video_hero_urls: string[];
}

export interface VideoContenido {
  video_url?: string;
  video_embed?: string;
  poster_url: string;
}

export interface ArticuloZamac {
  id: string; // or number if the DB uses int, assuming string/uuid or acceptable as string
  sku: string;
  nombre_articulo: string; // Changed from 'nombre'
  categoria: string;
  foto_url: string;
  descripcion: string; // Now required
}

export type ViewState = 'HOME' | 'PRODUCT_DETAIL';

export interface MockDatabase {
  empresa_info: EmpresaInfo;
  video_contenido: VideoContenido;
  articulos_zamac: ArticuloZamac[];
}