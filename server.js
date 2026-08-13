const express = require("express");
const multer = require("multer");
const archiver = require("archiver");
const sharp = require("sharp");
const fs = require("fs");
const path = require("path");
const sizes = require("./lib/sizes");

const app = express();
const PORT = 3000;
const OUTPUT_DIR = path.join(__dirname, "output");

const upload = multer({ storage: multer.memoryStorage() });

app.use(express.static(path.join(__dirname, "public")));
app.use("/output", express.static(OUTPUT_DIR));

app.post("/api/generate", upload.single("logo"), async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: "Nenhum arquivo enviado." });
    }

    if (!req.file.mimetype.startsWith("image/")) {
        return res.status(400).json({ error: "O arquivo enviado precisa ser uma imagem." });
    }

    try {
        if (!fs.existsSync(OUTPUT_DIR)) {
            fs.mkdirSync(OUTPUT_DIR);
        }
        for (const entry of fs.readdirSync(OUTPUT_DIR)) {
            fs.unlinkSync(path.join(OUTPUT_DIR, entry));
        }

        const files = [];
        for (const { label, file, width, height } of sizes) {
            await sharp(req.file.buffer)
                .resize(width, height, {
                    fit: "contain",
                    background: { r: 0, g: 0, b: 0, alpha: 0 },
                })
                .png()
                .toFile(path.join(OUTPUT_DIR, `${file}.png`));

            files.push({ label, file, width, height, url: `/output/${file}.png` });
        }

        res.json({ files });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Falha ao gerar as imagens." });
    }
});

app.get("/api/download-zip", (req, res) => {
    if (!fs.existsSync(OUTPUT_DIR) || fs.readdirSync(OUTPUT_DIR).length === 0) {
        return res.status(404).json({ error: "Nenhum arquivo gerado ainda." });
    }

    res.attachment("logo-assets.zip");

    const archive = archiver("zip");
    archive.on("error", (err) => {
        console.error(err);
        res.status(500).end();
    });

    archive.pipe(res);
    archive.directory(OUTPUT_DIR, false);
    archive.finalize();
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
