import { MockDatabase } from './types';

export const MOCK_DB: MockDatabase = {
  empresa_info: {
    titulo: "Detalles que Inspiran",
    descripcion: "Explora nuestra colección de herrajes y accesorios de moda. El toque final perfecto para elevar tus diseños.",
    video_hero_urls: [
      "https://apvrykblocmetfmmtpug.supabase.co/storage/v1/object/public/ZAMAK/VIDEO1.mp4",
      "https://apvrykblocmetfmmtpug.supabase.co/storage/v1/object/public/ZAMAK/VIDEO2.mp4",
      "https://apvrykblocmetfmmtpug.supabase.co/storage/v1/object/public/ZAMAK/VIDEO3.mp4"
    ]
  },
  video_contenido: {
    // Using a sample MP4 for demonstration. If null, would fall back to embed.
    video_url: "",
    video_embed: "https://www.youtube.com/embed/ScMzIvxBSi4?si=6I5k8t2q4Q8Z8Z1_", // Generic manufacturing/abstract loop
    poster_url: "https://picsum.photos/id/192/1920/800"
  },
  articulos_zamac: [
    {
      id: "1",
      sku: "HB-2045",
      nombre_articulo: "Hebilla Clásica 35mm",
      categoria: "Hebillas",
      foto_url: "https://picsum.photos/id/250/800/800",
      descripcion: "Hebilla de diseño atemporal con acabado pulido espejo. Ideal para cinturones formales de 35mm. Resistencia a la corrosión garantizada por 5 años."
    },
    {
      id: "2",
      sku: "RM-0092",
      nombre_articulo: "Remache Plano 8mm",
      categoria: "Remaches",
      foto_url: "https://picsum.photos/id/251/800/800",
      descripcion: "Remache de cabeza plana minimalista. Sistema de fijación a presión de alta seguridad."
    },
    {
      id: "3",
      sku: "MS-1102",
      nombre_articulo: "Mosquetón Giratorio",
      categoria: "Herrajes",
      foto_url: "https://picsum.photos/id/252/800/800",
      descripcion: "Mosquetón de alta resistencia para bolsos de mano. Mecanismo de giro 360 grados suave y silencioso."
    },
    {
      id: "4",
      sku: "PL-5500",
      nombre_articulo: "Placa de Marca Personalizable",
      categoria: "Accesorios",
      foto_url: "https://picsum.photos/id/253/800/800",
      descripcion: "Placa rectangular lista para grabado láser o pantógrafo. Acabado cepillado premium."
    },
    {
      id: "5",
      sku: "HB-2050",
      nombre_articulo: "Hebilla Moderna 40mm",
      categoria: "Hebillas",
      foto_url: "https://picsum.photos/id/254/800/800",
      descripcion: "Diseño geométrico contemporáneo. Estructura ligera pero robusta para uso diario."
    },
    {
      id: "6",
      sku: "CN-8800",
      nombre_articulo: "Cadena Eslabón Cubano",
      categoria: "Cadenas",
      foto_url: "https://picsum.photos/id/255/800/800",
      descripcion: "Cadena decorativa de eslabón cubano grueso. Perfecta para asas de bolsos luxury."
    },
    {
      id: "7",
      sku: "AR-3001",
      nombre_articulo: "Argolla D Soldada",
      categoria: "Herrajes",
      foto_url: "https://picsum.photos/id/256/800/800",
      descripcion: "Argolla en forma de D con unión soldada invisible. Máxima resistencia a la tracción."
    },
    {
      id: "8",
      sku: "BT-9002",
      nombre_articulo: "Botón Magnético Invisible",
      categoria: "Cierres",
      foto_url: "https://picsum.photos/id/257/800/800",
      descripcion: "Cierre magnético ultra delgado para ocultar entre capas de piel o tela."
    }
  ]
};