
import { useRef, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import {
    Copy,
    Download,
    Check,
    X,
    QrCode,
} from "lucide-react";

import ShareButton from "./ShareButton";

export default function QRCodePreview({ url, onClose }) {
    const qrRef = useRef(null);
    const [copied, setCopied] = useState(false);

    if (!url) return null;

    async function handleCopy() {
        try {
            await navigator.clipboard.writeText(url);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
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

        const downloadUrl = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = downloadUrl;
        link.download = "shortit-qr-code.svg";

        document.body.appendChild(link);
        link.click();
        link.remove();

        URL.revokeObjectURL(downloadUrl);
    }

    return (
        <aside className="qr-preview-card">
            <button
                className="qr-preview-close"
                onClick={onClose}
                title="Close QR preview"
                aria-label="Close QR preview"
            >
                <X size={17} />
            </button>

            <div className="qr-preview-heading">
                <div className="qr-preview-heading-icon">
                    <QrCode size={19} />
                </div>

                <div>
                    <h3>Your QR Code</h3>
                    <p>Ready to scan and share</p>
                </div>
            </div>

            <div className="qr-preview-image" ref={qrRef}>
                <QRCodeSVG
                    value={url}
                    size={166}
                    level="H"
                    includeMargin={true}
                    bgColor="#ffffff"
                    fgColor="#111827"
                />
            </div>

            <div className="qr-preview-url" title={url}>
                {url}
            </div>

            <div className="qr-preview-actions">
                <button
                    className="qr-preview-copy"
                    onClick={handleCopy}
                >
                    {copied ? <Check size={15} /> : <Copy size={15} />}
                    {copied ? "Copied" : "Copy link"}
                </button>

                <ShareButton url={url} />

                <button
                    className="qr-preview-download"
                    onClick={handleDownload}
                >
                    <Download size={15} />
                    Download
                </button>
            </div>

            <p className="qr-preview-footer">
                Scan this code to open your shortened URL
            </p>
        </aside>
    );
}
