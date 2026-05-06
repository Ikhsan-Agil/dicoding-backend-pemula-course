import express from 'express';

const router = express.Router();

router.get('/', (_, res) => {
    res.send('Homepage');
});

router.get('/about', (_, res) => {
    res.send('About page');
});

// Menangani route dengan parameter opsional
router.get('/hello{/:name}', (req, res) => {
    const { name = 'stranger' } = req.params;
    // Menangani query parameter 'lang'
    const { lang } = req.query;
    
    if (lang === 'id') {
        res.send(`Halo, ${name}!`);
    }

    res.send(`Hello, ${name}!`);
})

// Menangani request dengan method selain GET untuk route '/'
router.all('/', (_, res) => {
    res.status(405).send('Halaman tidak dapat diakses dengan method tersebut');
});

// Menangani request dengan method selain GET untuk route '/about'
router.all('/about', (_, res) => {
    res.status(405).send('Halaman tidak dapat diakses dengan method tersebut');
});

// Jika tidak ada route yang cocok, tampilkan halaman 404
router.use((_, res) => {
    res.status(404).send('Halaman tidak ditemukan!');
});

export default router;