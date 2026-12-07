
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    ArrowLeft,
    Copy,
    ExternalLink,
    Link2,
    MousePointerClick,
    CalendarDays,
    QrCode,
} from "lucide-react";

import QRCodeModal from "../components/QRCodeModal";
import ShareButton from "../components/ShareButton";

import {
    getUrlDetails,
    getShortUrl,
} from "../services/api";

function formatDate(date) {
    if (!date) return "—";

    return new Date(date).toLocaleString(undefined, {
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
}

export default function UrlDetails() {
    const { shortCode } = useParams();
    const navigate = useNavigate();

    const [url, setUrl] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [copied, setCopied] = useState(false);
    const [qrOpen, setQrOpen] = useState(false);

    useEffect(() => {
        async function fetchDetails() {
            try {
                setLoading(true);
                setError("");

                const result = await getUrlDetails(shortCode);
                setUrl(result);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to retrieve this URL."
                );
            } finally {
                setLoading(false);
            }
        }

        fetchDetails();
    }, [shortCode]);

    async function handleCopy() {
        if (!url) return;

        try {
            await navigator.clipboard.writeText(
                getShortUrl(url.shortCode)
            );

            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
        } catch {
            setError("Unable to copy the URL.");
        }
    }

    if (loading) {
        return (
            <div className="page-container">
                <div className="empty-state">
                    Loading URL details...
                </div>
            </div>
        );
    }

    if (error || !url) {
        return (
            <div className="page-container">
                <button
                    className="back-button"
                    onClick={() => navigate("/links")}
                >
                    <ArrowLeft size={16} />
                    Back to My Links
                </button>

                <div className="empty-state">
                    <h2>URL not found</h2>
                    <p>
                        {error || "This shortened URL does not exist."}
                    </p>
                </div>
            </div>
        );
    }

    const shortUrl = getShortUrl(url.shortCode);

    return (
        <div className="page-container">

            <button
                className="back-button"
                onClick={() => navigate("/links")}
            >
                <ArrowLeft size={17} />
                Back to My Links
            </button>

            <section className="page-heading">
                <div>
                    <p className="eyebrow">LINK INFORMATION</p>
                    <h1>Link Details</h1>
                    <p className="page-description">
                        Detailed performance and information for this URL.
                    </p>
                </div>
            </section>

            {/* Shortened URL information */}
            <section className="url-details-card glass-panel">

                <div className="details-card-heading">
                    <div className="details-icon">
                        <Link2 size={22} />
                    </div>

                    <div>
                        <h2>Shortened URL</h2>
                        <p>Your shareable link</p>
                    </div>
                </div>

                <div className="details-short-url">
                    <a
                        href={shortUrl}
                        target="_blank"
                        rel="noreferrer"
                    >
                        {shortUrl}
                    </a>
                </div>

                {/* Actions */}
                <div className="details-actions">

                    <button
                        className="btn-primary"
                        onClick={handleCopy}
                    >
                        <Copy size={16} />
                        {copied ? "Copied!" : "Copy URL"}
                    </button>

                    <ShareButton url={shortUrl} />

                    <button
                        className="btn-secondary"
                        onClick={() => setQrOpen(true)}
                    >
                        <QrCode size={16} />
                        Generate QR
                    </button>

                    <a
                        className="btn-secondary"
                        href={shortUrl}
                        target="_blank"
                        rel="noreferrer"
                    >
                        <ExternalLink size={16} />
                        Open URL
                    </a>

                </div>
            </section>

            {/* Statistics */}
            <section className="stats-grid">

                <div className="stats-card glass-panel">
                    <div className="stats-card-top">
                        <div>
                            <p className="stats-card-title">
                                Total Clicks
                            </p>

                            <h2 className="stats-card-value">
                                {(Number(url.clickCount) || 0).toLocaleString()}
                            </h2>
                        </div>

                        <div className="stats-card-icon">
                            <MousePointerClick size={21} />
                        </div>
                    </div>

                    <div className="stats-card-bottom">
                        <span className="stats-card-description">
                            Total visits recorded
                        </span>
                    </div>
                </div>

                <div className="stats-card glass-panel">
                    <div className="stats-card-top">
                        <div>
                            <p className="stats-card-title">
                                Short Code
                            </p>

                            <h2 className="stats-card-value">
                                {url.shortCode}
                            </h2>
                        </div>

                        <div className="stats-card-icon">
                            <Link2 size={21} />
                        </div>
                    </div>

                    <div className="stats-card-bottom">
                        <span className="stats-card-description">
                            Unique URL identifier
                        </span>
                    </div>
                </div>

            </section>

            {/* URL information */}
            <section className="url-information glass-panel">

                <div className="section-heading">
                    <h2>URL Information</h2>
                </div>

                <div className="url-information-row">
                    <span>Original URL</span>

                    <a
                        href={url.originalUrl}
                        target="_blank"
                        rel="noreferrer"
                    >
                        {url.originalUrl}
                    </a>
                </div>

                <div className="url-information-row">
                    <span>Short Code</span>
                    <strong>{url.shortCode}</strong>
                </div>

                <div className="url-information-row">
                    <span>
                        <CalendarDays size={15} />
                        Created At
                    </span>

                    <strong>{formatDate(url.createdAt)}</strong>
                </div>

                <div className="url-information-row">
                    <span>
                        <MousePointerClick size={15} />
                        Last Visited
                    </span>

                    <strong>
                        {url.lastVisitedAt
                            ? formatDate(url.lastVisitedAt)
                            : "Never visited"}
                    </strong>
                </div>

            </section>

            {/* QR Code Modal */}
            {qrOpen && (
                <QRCodeModal
                    url={shortUrl}
                    onClose={() => setQrOpen(false)}
                />
            )}

        </div>
    );
}
