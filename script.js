"use strict";

/* MOUNA LKATIBA - QR GENERATOR */

const QR_SIZE = 300;

function getValue(id) {
    const element = document.getElementById(id);
    return element ? element.value.trim() : "";
}

/* GENERATE QR */

function generateQRCode(containerId, text) {
    const container = document.getElementById(containerId);

    if (!container || typeof QRCode === "undefined") {
        alert("QR Code library could not load. Please refresh the page.");
        return false;
    }

    container.innerHTML = "";

    new QRCode(container, {
        text: text,
        width: QR_SIZE,
        height: QR_SIZE,
        correctLevel: QRCode.CorrectLevel.L
    });

    return true;
}

/* DOWNLOAD QR */

function downloadQRImage(containerId, filename, extraText = "") {
    const container = document.getElementById(containerId);
    const qr = container ? container.querySelector("canvas") : null;

    if (!qr) {
        alert("Please generate the QR Code first.");
        return;
    }

    const lines = extraText
        ? extraText.split("\n").filter(line => line.trim())
        : [];

    const output = document.createElement("canvas");
    const ctx = output.getContext("2d");

    const lineHeight = 26;

    output.width = 340;
    output.height = 340 + lines.length * lineHeight + 20;

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, output.width, output.height);

    ctx.drawImage(qr, 20, 20, QR_SIZE, QR_SIZE);

    ctx.fillStyle = "#173d32";
    ctx.font = "bold 17px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    lines.forEach((line, index) => {
        ctx.fillText(
            line,
            170,
            353 + index * lineHeight,
            310
        );
    });

    const link = document.createElement("a");
    link.download = filename;
    link.href = output.toDataURL("image/png");
    link.click();
}

/* INTRODUCTION */

function updateIntroduction() {
    const intro = getValue("intro-text");
    const display = document.getElementById("intro-display");

    if (display) {
        display.textContent = intro;
    }
}

document.getElementById("intro-text")?.addEventListener(
    "input",
    updateIntroduction
);

updateIntroduction();

/* WHATSAPP QR */

function generateWhatsAppQR() {
    const phone = getValue("phone");
    const message = getValue("message");
    const caption = getValue("qr-caption");

    if (!phone) {
        alert("Please enter a WhatsApp phone number.");
        return;
    }

    const cleanPhone = phone.replace(/[\s+()-]/g, "");

    if (!/^\d{8,15}$/.test(cleanPhone)) {
        alert("Please enter a valid international phone number.");
        return;
    }

    const whatsappURL =
        `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;

    if (!generateQRCode("qrcode", whatsappURL)) return;

    const captionDisplay =
        document.getElementById("qr-caption-display");

    captionDisplay.textContent = caption;
    captionDisplay.style.display = caption ? "block" : "none";

    document.getElementById("qr-result").style.display = "block";

    updateIntroduction();
}

function downloadQR() {
    downloadQRImage(
        "qrcode",
        "MOUNA-LKATIBA-WHATSAPP.png",
        getValue("qr-caption")
    );
}

/* EMAIL QR */

function generateEmailQR() {
    const email = getValue("email");
    const subject = getValue("email-subject");
    const message = getValue("email-message");

    if (!email) {
        alert("Please enter an email address.");
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    const emailURL =
        `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;

    if (!generateQRCode("email-qrcode", emailURL)) return;

    document.getElementById("email-result").style.display = "block";
}

function downloadEmailQR() {
    downloadQRImage(
        "email-qrcode",
        "MOUNA-LKATIBA-EMAIL.png"
    );
}

/* GOOGLE MAPS QR */

function generateMapsQR() {
    const address = getValue("office-address");
    const mapsLink = getValue("maps-link");

    if (!address && !mapsLink) {
        alert("Please enter an office address or Google Maps link.");
        return;
    }

    if (!mapsLink) {
        alert("Please enter your Google Maps link.");
        return;
    }

    try {
        const url = new URL(mapsLink);

        const allowedHosts = [
            "maps.google.com",
            "www.google.com",
            "google.com",
            "maps.app.goo.gl"
        ];

        if (
            url.protocol !== "https:" ||
            !allowedHosts.includes(url.hostname)
        ) {
            alert("Please enter a valid Google Maps link.");
            return;
        }

        if (!generateQRCode("maps-qrcode", url.href)) return;

        document.getElementById("office-address-display").textContent =
            address;

        document.getElementById("maps-result").style.display = "block";

    } catch (error) {
        alert("Please enter a valid Google Maps link.");
    }
}

function downloadMapsQR() {
    downloadQRImage(
        "maps-qrcode",
        "MOUNA-LKATIBA-GOOGLE-MAPS.png",
        getValue("office-address")
    );
}
