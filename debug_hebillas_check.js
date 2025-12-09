
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = "https://apvrykblocmetfmmtpug.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFwdnJ5a2Jsb2NtZXRmbW10cHVnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ5NzE4MDIsImV4cCI6MjA4MDU0NzgwMn0.MGI6BtiYQRcxyCdWd8i62YT2EhWp55MgWbtpaBtnLds";

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

const folderMap = {
    'JALADOR': 'JALADORES',
    'BOTON': 'BOTONES',
    'HEBILLA': 'HEBILLAS',
    'REMACHE': 'REMACHES'
};

async function checkUrl(url) {
    try {
        const res = await fetch(url, { method: 'HEAD' });
        return res.status === 200;
    } catch {
        return false;
    }
}

async function run() {
    console.log("Fetching HEBILLAS items and checking URL accessibility...");
    const { data, error } = await supabase
        .from('articulos_zamac')
        .select('*')
        .ilike('categoria', '%HEBILLA%')
        .limit(3); // Just check 3

    if (error || !data) { console.error(error); return; }

    for (const item of data) {
        const cleanCategory = item.categoria?.trim();
        // Mimic current logic
        let bucketFolder = folderMap[cleanCategory] || cleanCategory;
        const cleanFilename = item.foto_url?.trim();

        // Variation 1: As generated (Current Logic)
        const url1 = `${SUPABASE_URL}/storage/v1/object/public/ZAMAK/${bucketFolder}/${encodeURIComponent(cleanFilename)}`;

        // Variation 2: Lowercase Folder
        const url2 = `${SUPABASE_URL}/storage/v1/object/public/ZAMAK/${bucketFolder.toLowerCase()}/${encodeURIComponent(cleanFilename)}`;

        // Variation 3: Singular Folder (HEBILLA)
        const url3 = `${SUPABASE_URL}/storage/v1/object/public/ZAMAK/HEBILLA/${encodeURIComponent(cleanFilename)}`;

        // Variation 4: Singular Lowercase Folder (hebilla)
        const url4 = `${SUPABASE_URL}/storage/v1/object/public/ZAMAK/hebilla/${encodeURIComponent(cleanFilename)}`;

        // Variation 5: Lowercase Filename
        const url5 = `${SUPABASE_URL}/storage/v1/object/public/ZAMAK/${bucketFolder}/${encodeURIComponent(cleanFilename.toLowerCase())}`;

        console.log(`\nChecking item ${item.id} (${cleanFilename}):`);

        if (await checkUrl(url1)) console.log(`[OK] Current Logic: ${url1}`);
        else console.log(`[FAIL] Current Logic: ${url1}`);

        if (await checkUrl(url2)) console.log(`[OK] Lowercase Folder: ${url2}`);
        if (await checkUrl(url3)) console.log(`[OK] Singular Folder: ${url3}`);
        if (await checkUrl(url4)) console.log(`[OK] Singular Lowercase: ${url4}`);
        if (await checkUrl(url5)) console.log(`[OK] Lowercase Filename: ${url5}`);
    }
}

run();
