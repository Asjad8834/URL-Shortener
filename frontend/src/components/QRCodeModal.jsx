
import { useRef, useState } from "react";
import { QRCodeSVG } from "qrcode.react";

import {
    X,
    Copy,
    Download,
    ExternalLink,
    Check,
    QrCode
} from "lucide-react";

export default function QRCodeModal({ url, onClose }) {

    const qrRef = useRef(null);
    const [copied, setCopied] = useState(false);

    async function handleCopy() {
        try {
            await navigator.clipboard.writeText(url);

            setCopied(true);

            setTimeout(() => {
                setCopied(false);
            }, 1500);

        } catch {
            alert("Unable to copy URL.");
        }
    }

    function handleDownload() {
        const svg = qrRef.current?.querySelector("svg");

        if (!svg) return;

        const svgData = new XMLSerializer().serializeToString(svg);

        const blob = new Blob(
            [svgData],
            { type: "image/svg+xml;charset=utf-8" }
        );

        const objectUrl = URL.createObjectURL(blob);
        const image = new Image();

        image.onload = () => {
            const canvas = document.createElement("canvas");

            canvas.width = 1000;
            canvas.height = 1000;

            const context = canvas.getContext("2d");

            // White background for reliable QR scanning
            context.fillStyle = "#ffffff";
            context.fillRect(0, 0, 1000, 1000);

            context.drawImage(image, 0, 0, 1000, 1000);

            URL.revokeObjectURL(objectUrl);

            const pngUrl = canvas.toDataURL("image/png");

            const downloadLink = document.createElement("a");

            downloadLink.href = pngUrl;
            downloadLink.download = "shortit-qr-code.png";

            downloadLink.click();
        };

        image.onerror = () => {
            URL.revokeObjectURL(objectUrl);
            alert("Unable to generate QR image.");
        };

        image.src = objectUrl;
    }

    return (
        <div
            className="modal-backdrop"
            onMouseDown={(e) => {
                if (e.target === e.currentTarget) onClose();
            }}
        >
            <section
                className="modal glass-panel qr-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="qr-title"
            >

                <button
                    className="modal-close icon-button"
                    onClick={onClose}
                    aria-label="Close modal"
                >
                    <X size={19} />
                </button>

                <div className="modal-icon">
                    <span className="brand-mark">
                        <QrCode size={21} />
                    </span>
                </div>

                <p className="eyebrow">
                    YOUR QR CODE
                </p>

                <h2 id="qr-title">
                    Scan to open your link
                </h2>

                <p className="modal-subtitle">
                    Anyone with this QR code can visit your shortened URL.
                </p>

                {/* QR Code */}
                <div className="qr-frame" ref={qrRef}>
                    <QRCodeSVG
                        value={url}
                        size={220}
                        level="H"
                        includeMargin
                        bgColor="#ffffff"
                        fgColor="#151515"
                    />
                </div>

                <div className="qr-url">
                    {url}
                </div>

                {/* Actions */}
                <div className="modal-actions">

                    <button
                        className="btn btn-secondary"
                        onClick={handleCopy}
                    >
                        {copied ? (
                            <Check size={16} />
                        ) : (
                            <Copy size={16} />
                        )}

                        {copied ? "Copied" : "Copy link"}
                    </button>

                    <button
                        className="btn btn-primary"
                        onClick={handleDownload}
                    >
                        <Download size={16} />
                        Download PNG
                    </button>

                </div>

                <a
                    className="text-link"
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                >
                    Open shortened link
                    <ExternalLink size={13} />
                </a>

            </section>
        </div>
    );
}
