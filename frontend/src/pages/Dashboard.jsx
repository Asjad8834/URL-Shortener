
import { useEffect, useState } from "react";
import {
    Link2,
    MousePointerClick,
    BarChart3,
    Activity,
    Copy,
    ExternalLink,
    QrCode,
} from "lucide-react";

import StatsCard from "../components/StatsCard";
import UrlForm from "../components/UrlForm";
import QRCodePreview from "../components/QRCodePreview";

import {
    getUrls,
    createShortUrl,
    getShortUrl,
} from "../services/api";

function formatDate(date) {
    if (!date) return "—";

    return new Date(date).toLocaleDateString(undefined, {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
}

export default function Dashboard() {
    const [urls, setUrls] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [qrUrl, setQrUrl] = useState("");
    const [copiedCode, setCopiedCode] = useState("");

    async function fetchUrls() {
        try {
            setError("");

            const response = await getUrls();

            const records = Array.isArray(response?.data)
                ? response.data
                : [];

            setUrls(records);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load your URLs."
            );
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchUrls();
    }, []);

    async function handleShorten(originalUrl) {
        try {
            const result = await createShortUrl(originalUrl);

            if (result?.shortCode) {
                setQrUrl(
                    result.shortUrl || getShortUrl(result.shortCode)
                );
            } else {
                setError("URL was created, but its QR code could not be generated.");
            }

            await fetchUrls();

            return result;
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to shorten this URL."
            );

            throw err;
        }
    }

    async function handleCopy(shortCode) {
        try {
            await navigator.clipboard.writeText(
                getShortUrl(shortCode)
            );

            setCopiedCode(shortCode);
            setTimeout(() => setCopiedCode(""), 1800);
        } catch {
            setError("Unable to copy the URL.");
        }
    }

    const totalLinks = urls.length;

    const totalClicks = urls.reduce(
        (total, url) => total + (Number(url.clickCount) || 0),
        0
    );

    const activeLinks = urls.filter(
        (url) => (Number(url.clickCount) || 0) > 0
    ).length;

    const recentUrls = urls.slice(0, 5);

    return (
        <div className="page-container">

            {/* Dashboard heading and QR preview */}
            <section className="dashboard-hero">
                <div className="dashboard-hero-content">
                    <p className="eyebrow">OVERVIEW</p>

                    <h1>Dashboard</h1>

                    <p className="page-description">
                        Manage your shortened links from one place.
                    </p>

                    <div className="dashboard-form-section">
                        <div className="section-heading">
                            <h2>Shorten a URL</h2>
                            <p>
                                Turn long URLs into short, shareable links.
                            </p>
                        </div>

                        <UrlForm onShorten={handleShorten} />
                    </div>
                </div>

                <div className="dashboard-qr-area">
                    {qrUrl ? (
                        <QRCodePreview
                            url={qrUrl}
                            onClose={() => setQrUrl("")}
                        />
                    ) : (
                        <div className="qr-placeholder">
                            <div className="qr-placeholder-icon">
                                <QrCode size={35} />
                            </div>

                            <h3>Your QR code appears here</h3>

                            <p>
                                Shorten a URL and its QR code will be
                                generated automatically.
                            </p>

                            <span className="qr-placeholder-tag">
                                READY TO SHARE
                            </span>
                        </div>
                    )}
                </div>
            </section>

            {error && (
                <div className="error-message">{error}</div>
            )}

            {/* Statistics */}
            <section className="stats-grid">
                <StatsCard
                    title="Total Links"
                    value={totalLinks}
                    description="Links created"
                    icon={Link2}
                />

                <StatsCard
                    title="Total Clicks"
                    value={totalClicks.toLocaleString()}
                    description="Clicks across all loaded links"
                    icon={MousePointerClick}
                />

                <StatsCard
                    title="Engaged Links"
                    value={activeLinks}
                    description="Links with at least one click"
                    icon={Activity}
                />

                <StatsCard
                    title="Average Clicks"
                    value={
                        totalLinks
                            ? (totalClicks / totalLinks).toFixed(1)
                            : "0"
                    }
                    description="Clicks per link"
                    icon={BarChart3}
                />
            </section>

            {/* Recent links */}
            <section className="recent-links-section glass-panel">
                <div className="section-heading section-heading-row">
                    <div>
                        <h2>Recent Links</h2>
                        <p>Your latest shortened URLs.</p>
                    </div>

                    <a href="/links" className="text-link">
                        View all links
                    </a>
                </div>

                {loading ? (
                    <p className="empty-state">
                        Loading your links...
                    </p>
                ) : recentUrls.length === 0 ? (
                    <div className="empty-state">
                        <Link2 size={30} />
                        <h3>No links yet</h3>
                        <p>Create your first shortened URL above.</p>
                    </div>
                ) : (
                    <div className="recent-links-list">
                        {recentUrls.map((url) => (
                            <div
                                className="recent-link-item"
                                key={url._id || url.shortCode}
                            >
                                <div className="recent-link-info">
                                    <strong>
                                        {getShortUrl(url.shortCode)}
                                    </strong>

                                    <span>{url.originalUrl}</span>

                                    <small>
                                        Created {formatDate(url.createdAt)}
                                    </small>
                                </div>

                                <div className="recent-link-meta">
                                    <span>
                                        {url.clickCount || 0} clicks
                                    </span>

                                    <button
                                        className="icon-button"
                                        title="Copy short URL"
                                        onClick={() =>
                                            handleCopy(url.shortCode)
                                        }
                                    >
                                        {copiedCode === url.shortCode
                                            ? "Copied"
                                            : <Copy size={16} />}
                                    </button>

                                    <button
                                        className="icon-button"
                                        title="Show QR code"
                                        onClick={() =>
                                            setQrUrl(
                                                getShortUrl(url.shortCode)
                                            )
                                        }
                                    >
                                        <QrCode size={16} />
                                    </button>

                                    <a
                                        className="icon-button"
                                        href={getShortUrl(url.shortCode)}
                                        target="_blank"
                                        rel="noreferrer"
                                        title="Open short URL"
                                    >
                                        <ExternalLink size={16} />
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}
