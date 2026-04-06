export default async function handler(req, res) {
  if (req.method === 'POST') {
    // 🔗 URL Google Apps Script Mas yang Baru (URL /exec)
    const GAS_URL = "https://script.google.com/macros/s/AKfycbzH7Mzki5gHcjasHIAHluJ-YbM6SdbOgI76Q-3kM2qPeZcDAVyDYB2N4uH3Uds3VJ83/exec";

    try {
      // 🚀 Teruskan data dari Telegram ke GAS
      const response = await fetch(GAS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(req.body),
        redirect: 'follow' // INI KUNCINYA: Vercel bakal ngikutin redirect 302 Google sampai dapet hasil!
      });

      // Balas Telegram segera
      return res.status(200).json({ ok: true });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: 'Gagal ke GAS' });
    }
  } else {
    res.status(405).send('Method Not Allowed');
  }
}
