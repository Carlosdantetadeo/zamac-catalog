
import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://apvrykblocmetfmmtpug.supabase.co'
const BUCKET = 'ZAMAK'
// We don't need the key for public URL checks, simple fetch is enough
// But we use the pattern: [URL]/storage/v1/object/public/[BUCKET]/[PATH]

const styles = [
    { cat: 'JALADOR', file: 'JALADOR (1).jpg' },
    { cat: 'jalador', file: 'JALADOR (1).jpg' },
    { cat: 'JALADORES', file: 'JALADOR (1).jpg' },
    { cat: 'jaladores', file: 'JALADOR (1).jpg' },
    { cat: 'JALADOR', file: 'jalador (1).jpg' },
    { cat: 'jalador', file: 'jalador (1).jpg' },
    { cat: '', file: 'JALADOR (1).jpg' }, // Maybe at root?
]

async function checkUrls() {
    console.log("Checking URL accessibility...")

    for (const style of styles) {
        const path = style.cat ? `${style.cat}/${style.file}` : style.file;
        const encodedPath = style.cat
            ? `${style.cat}/${encodeURIComponent(style.file)}`
            : encodeURIComponent(style.file);

        const url = `${SUPABASE_URL}/storage/v1/object/public/${BUCKET}/${encodedPath}`;

        try {
            const res = await fetch(url, { method: 'HEAD' });
            console.log(`[${res.status}] ${url}`);
            if (res.status === 200) {
                console.log("\n!!! FOUND VALID URL PATTERN !!!");
                console.log(`Format: Category='${style.cat}' File='${style.file}'`);
                return;
            }
        } catch (e) {
            console.log(`[ERR] ${url} - ${e.message}`);
        }
    }
    console.log("\nNo valid public URL found in common variations.");
}

checkUrls();
