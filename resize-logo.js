const sharp = require("sharp");
const fs = require("fs");
const sizes = require("./lib/sizes");

const SOURCE = "logo.png";
const OUTPUT_DIR = "output";

async function generate() {
    if (!fs.existsSync(SOURCE)) {
        throw new Error(`Arquivo fonte não encontrado: ${SOURCE}`);
    }

    if (!fs.existsSync(OUTPUT_DIR)) {
        fs.mkdirSync(OUTPUT_DIR);
    }

    for (const { label, file, width, height } of sizes) {
        console.log(`Gerando ${label} (${width}x${height})...`);

        await sharp(SOURCE)
            .resize(width, height, {
                fit: "contain",
                background: { r: 0, g: 0, b: 0, alpha: 0 },
            })
            .png()
            .toFile(`${OUTPUT_DIR}/${file}.png`);

        console.log(`✔ ${label}`);
    }

    console.log("Concluído");
}

generate().catch((err) => {
    console.error("ERRO:");
    console.error(err);
});
