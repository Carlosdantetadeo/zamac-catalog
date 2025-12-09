
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = "https://apvrykblocmetfmmtpug.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFwdnJ5a2Jsb2NtZXRmbW10cHVnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ5NzE4MDIsImV4cCI6MjA4MDU0NzgwMn0.MGI6BtiYQRcxyCdWd8i62YT2EhWp55MgWbtpaBtnLds";

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

async function run() {
  console.log("Fetching items with 'HEBILLA' or 'HEBILLAS' in category...");
  const { data, error } = await supabase
    .from('articulos_zamac')
    .select('*')
    .ilike('categoria', '%HEBILLA%');

  if (error) {
    console.error("Error:", error);
    return;
  }

  console.log(`Found ${data.length} items for Hebillas.`);
  if (data.length > 0) {
      console.log("Sample items (first 5):");
      data.slice(0, 5).forEach(item => {
          console.log("-----------------------------------------");
          console.log(`ID: ${item.id}`);
          console.log(`Category: '${item.categoria}'`);
          console.log(`Foto URL (raw): '${item.foto_url}'`);
          
          // Mimic the service logic
           const cleanCategory = item.categoria?.trim();
            const folderMap = {
                'JALADOR': 'JALADORES',
                'BOTON': 'BOTONES',
                'HEBILLA': 'HEBILLAS',
                'REMACHE': 'REMACHES'
            };
            const bucketFolder = folderMap[cleanCategory] || cleanCategory;
            const cleanFilename = item.foto_url?.trim();
            const safeFilename = encodeURIComponent(cleanFilename);
            const fullImageUrl = `${SUPABASE_URL}/storage/v1/object/public/ZAMAK/${bucketFolder}/${safeFilename}`;
            console.log(`Generated URL: ${fullImageUrl}`);
      });
  } else {
      console.log("No items found. Trying to list all categories...");
      const { data: allData } = await supabase.from('articulos_zamac').select('categoria');
      const cats = new Set(allData.map(d => d.categoria));
      console.log("All categories in DB:", Array.from(cats));
  }
}

run();
