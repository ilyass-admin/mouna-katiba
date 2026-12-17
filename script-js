"use strict";

function generateWhatsAppQR() {
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();
    const result = document.getElementById("qr-result");
    const qrContainer = document.getElementById("qrcode");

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

    qrContainer.innerHTML = "";
    result.style.display = "block";

    new QRCode(qrContainer, {
        text: whatsappURL,
        width: 220,
        height: 220,
        correctLevel: QRCode.CorrectLevel.H
    });
}

function downloadQR() {
    const qr = document.querySelector("#qrcode canvas");

    if (!qr) {
        alert("Please generate a QR Code first.");
        return;
    }

    const link = document.createElement("a");
    link.download = "webora-whatsapp-qr.png";
    link.href = qr.toDataURL("image/png");
    link.click();
}
