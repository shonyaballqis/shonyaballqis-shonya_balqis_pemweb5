import express from 'express';
import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

dotenv.config();

const app = express();
app.use(express.json());

// Inisialisasi koneksi Supabase
const supabaseUrl = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

// fungsi untuk menguji koneksi supabase
async function testSupabaseConnection() {
    try {
        // coba memanggil API metadata - fetch identitas project
        const { data, error } = await supabaseUrl.auth.getUser();

        if (error && !error.message.includes("Auth session missing")) {
            console.error('Koneksi ke Supabase gagal:', error.message);
            return false;
        }

        console.log('Koneksi ke Supabase berhasil.');
        return true;
    } catch (err) {
        console.error('Koneksi ke Supabase gagal:', err.message);
        return false;
    }
}


// route utama
app.get("/", (req, res) => {
    res.send('Selamat datang di API Koneksi Supabase!');
});

// jalankan server
const PORT = process.env.PORT || 3001;
app.listen(PORT, async () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
    await testSupabaseConnection();
});