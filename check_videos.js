
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = "https://apvrykblocmetfmmtpug.supabase.co";
const BUCKET = 'ZAMAK';

async function checkUrl(url) {
    try {
        const res = await fetch(url, { method: 'HEAD' });
        console.log(`[${res.status}] ${url}`);
        return res.status === 200;
    } catch (e) {
        console.log(`[ERR] ${url} - ${e.message}`);
        return false;
    }
}

async function run() {
    const filenames = ['VIDEO1.mp4', 'VIDEO2.mp4', 'VIDEO3.mp4', 'VIDEOS1.mp4', 'video1.mp4'];
    // Check root and potential folders
    const paths = ['', 'videos/', 'VIDEOS/'];

    for (const f of filenames) {
        for (const p of paths) {
            const url = `${SUPABASE_URL}/storage/v1/object/public/${BUCKET}/${p}${f}`;
            await checkUrl(url);
        }
    }
}

run();
