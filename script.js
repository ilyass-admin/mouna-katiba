"use strict";

function generateWhatsAppQR() {
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();

    const captionInput = document.getElementById("qr-caption");
    const introInput = document.getElementById("intro-text");

    const result = document.getElementById("qr-result");
    const qrContainer = document.getElementById("qrcode");

    const captionDisplay = document.getElementById("qr-caption-display");
    const introDisplay = document.getElementById("intro-display");

    const caption = captionInput ? captionInput.value.trim() : "";
    const intro = introInput ? introInput.value.trim() : "";

    if (!phone) {
        alert("Please enter a WhatsApp phone number.");
        return;
    }

    const cleanPhone = phone.replace(/[\s+()-]/g, "");

    if (!/^\d{8,15}$/.test(cleanPhone)) {
        alert("Please enter a valid international phone number.");
        return;
    }

    if (typeof QRCode === "undefined") {
        alert("QR Code library could not load. Please refresh the page.");
        return;
    }

    const whatsappURL =
        `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;

    qrContainer.innerHTML = "";

    if (captionDisplay) {
        captionDisplay.textContent = caption;
        captionDisplay.style.display = caption ? "block" : "none";
    }

    if (introDisplay) {
        introDisplay.textContent = intro;
    }

    result.style.display = "block";

    new QRCode(qrContainer, {
        text: whatsappURL,
        width: 300,
        height: 300,
        correctLevel: QRCode.CorrectLevel.L
    });
}

function downloadQR() {
    const qr = document.querySelector("#qrcode canvas");
    const captionDisplay = document.getElementById("qr-caption-display");

    if (!qr) {
        alert("Please generate a QR Code first.");
        return;
    }

    const caption = captionDisplay
        ? captionDisplay.textContent.trim()
        : "";

    const output = document.createElement("canvas");
    const ctx = output.getContext("2d");

    output.width = 340;
    output.height = caption ? 380 : 340;

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, output.width, output.height);

    ctx.drawImage(qr, 20, 20, 300, 300);

    if (caption) {
        ctx.fillStyle = "#173d32";
        ctx.font = "bold 18px Arial";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        const words = caption.split(/\s+/);
        const lines = [];
        let line = "";

        words.forEach(word => {
            const testLine = line ? line + " " + word : word;

            if (ctx.measureText(testLine).width > 300 && line) {
                lines.push(line);
                line = word;
            } else {
                line = testLine;
            }
        });

        if (line) {
            lines.push(line);
        }

        const lineHeight = 24;
        const startY = 340 + ((output.height - 340) - (lines.length * lineHeight)) / 2;

        lines.forEach((text, index) => {
            ctx.fillText(text, 170, startY + index * lineHeight);
        });
    }

    const link = document.createElement("a");

    link.download = "MOUNA-LKATIBA-QR.png";
    link.href = output.toDataURL("image/png");
    link.click();
}
