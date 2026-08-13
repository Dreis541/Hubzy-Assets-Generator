const dropzone = document.getElementById("dropzone");
const dropzoneText = document.getElementById("dropzone-text");
const fileInput = document.getElementById("file-input");
const generateBtn = document.getElementById("generate-btn");
const downloadBtn = document.getElementById("download-btn");
const status = document.getElementById("status");
const grid = document.getElementById("grid");

let selectedFile = null;

dropzone.addEventListener("click", () => fileInput.click());

dropzone.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropzone.classList.add("dragover");
});

dropzone.addEventListener("dragleave", () => {
    dropzone.classList.remove("dragover");
});

dropzone.addEventListener("drop", (e) => {
    e.preventDefault();
    dropzone.classList.remove("dragover");
    if (e.dataTransfer.files.length > 0) {
        setFile(e.dataTransfer.files[0]);
    }
});

fileInput.addEventListener("change", () => {
    if (fileInput.files.length > 0) {
        setFile(fileInput.files[0]);
    }
});

function setFile(file) {
    if (!file.type.startsWith("image/")) {
        status.textContent = "Selecione um arquivo de imagem.";
        return;
    }
    selectedFile = file;
    dropzoneText.textContent = `Selecionado: ${file.name}`;
    generateBtn.disabled = false;
    status.textContent = "";
}

generateBtn.addEventListener("click", async () => {
    if (!selectedFile) return;

    generateBtn.disabled = true;
    downloadBtn.disabled = true;
    grid.innerHTML = "";
    status.textContent = "Gerando tamanhos...";

    const formData = new FormData();
    formData.append("logo", selectedFile);

    try {
        const response = await fetch("/api/generate", {
            method: "POST",
            body: formData,
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Falha ao gerar as imagens.");
        }

        renderGrid(data.files);
        status.textContent = "Concluído!";
        downloadBtn.disabled = false;
    } catch (err) {
        status.textContent = err.message;
    } finally {
        generateBtn.disabled = false;
    }
});

downloadBtn.addEventListener("click", () => {
    window.location.href = "/api/download-zip";
});

function renderGrid(files) {
    grid.innerHTML = "";
    for (const { label, width, height, url } of files) {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <div class="thumb"><img src="${url}?t=${Date.now()}" alt="${label}" /></div>
            <div class="label">${label}</div>
            <div class="dims">${width}×${height}</div>
        `;
        grid.appendChild(card);
    }
}
