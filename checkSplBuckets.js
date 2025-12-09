
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://apvrykblocmetfmmtpug.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFwdnJ5a2Jsb2NtZXRmbW10cHVnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ5NzE4MDIsImV4cCI6MjA4MDU0NzgwMn0.MGI6BtiYQRcxyCdWd8i62YT2EhWp55MgWbtpaBtnLds'

const supabase = createClient(supabaseUrl, supabaseKey)

async function probe() {
    console.log("=== PROBING ZAMAK BUCKET ===");

    // 1. Try listing root with debug on error
    const { data: root, error: rootErr } = await supabase.storage.from('ZAMAK').list();
    if (rootErr) {
        console.log("Root List Error:", rootErr);
    } else {
        console.log(`Root List Success. Count: ${root.length}`);
        if (root.length > 0) console.log(root);
        else console.log("Root is empty (or hidden by RLS).");
    }

    // 2. Try blindly listing common variations of 'Jalador'
    const variations = ['JALADOR', 'JALADORES', 'jalador', 'jaladores', 'Jalador', 'Jaladores'];
    for (const v of variations) {
        console.log(`Probing folder: '${v}'...`);
        const { data, error } = await supabase.storage.from('ZAMAK').list(v);
        if (error) {
            console.log(` - Error: ${error.message}`);
        } else if (data && data.length > 0) {
            console.log(` - SUCCESS! Found ${data.length} files in '${v}'.`);
            console.log(` - Sample: ${data[0].name}`);
        } else {
            console.log(` - Empty or Access Denied.`);
        }
    }
}

probe();
