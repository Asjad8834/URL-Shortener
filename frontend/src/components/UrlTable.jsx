
import { useState } from "react";
import {
    Copy,
    ExternalLink,
    QrCode,
    Trash2,
    ChevronLeft,
    ChevronRight,
    Check
} from "lucide-react";

import { getShortUrl } from "../services/api";

function formatDate(date) {
    if (!date) return "—";

    return new Date(date).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric"
    });
}

export default function UrlTable({
    urls,
    pagination,
    page,
    onPageChange,
    onDelete,
    onQr,
    loading
}) {

    const [copied, setCopied] = useState("");

    async function handleCopy(shortCode) {
        try {
            await navigator.clipboard.writeText(
                getShortUrl(shortCode)
            );

            setCopied(shortCode);

            setTimeout(() => {
                setCopied("");
            }, 1500);

        } catch {
            alert("Unable to copy URL.");
        }
    }

    return (
        <section className="glass-panel table-panel">

            {/* Table heading */}
            <div className="table-heading">
                <div>
                    <h2>All shortened links</h2>
                    <p>Manage, copy and track your links.</p>
                </div>

                <span className="count-chip">
                    {pagination?.totalUrls ?? urls.length} links
                </span>
            </div>

            {/* Table */}
            <div className="table-scroll">
                <table>

                    <thead>
                        <tr>
                            <th>DESTINATION</th>
                            <th>SHORT LINK</th>
                            <th>CLICKS</th>
                            <th>CREATED</th>
                            <th>ACTIONS</th>
                        </tr>
                    </thead>

                    <tbody>

                        {loading ? (
                            <tr>
                                <td colSpan="5" className="empty-state">
                                    Loading your links...
                                </td>
                            </tr>
                        ) : urls.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="empty-state">
                                    No links found.
                                    Shorten your first URL to see it here.
                                </td>
                            </tr>
                        ) : (
                            urls.map((item) => {

                                let hostname = item.originalUrl;

                                try {
                                    hostname = new URL(item.originalUrl).hostname;
                                } catch {
                                    // Keep original URL as fallback
                                }

                                return (
                                    <tr key={item._id || item.shortCode}>

                                        {/* Destination */}
                                        <td>
                                            <div className="destination-cell">

                                                <span className="favicon-letter">
                                                    {hostname.charAt(0).toUpperCase()}
                                                </span>

                                                <div>
                                                    <strong>{hostname}</strong>

                                                    <small title={item.originalUrl}>
                                                        {item.originalUrl}
                                                    </small>
                                                </div>

                                            </div>
                                        </td>

                                        {/* Short URL */}
                                        <td>
                                            <span className="short-link-text">
                                                {getShortUrl(item.shortCode)}
                                            </span>
                                        </td>

                                        {/* Clicks */}
                                        <td>
                                            <span className="click-number">
                                                {item.clickCount || 0}
                                            </span>
                                        </td>

                                        {/* Creation date */}
                                        <td className="date-cell">
                                            {formatDate(item.createdAt)}
                                        </td>

                                        {/* Actions */}
                                        <td>
                                            <div className="row-actions">

                                                <button
                                                    className="table-action"
                                                    title="Copy short link"
                                                    onClick={() => handleCopy(item.shortCode)}
                                                >
                                                    {copied === item.shortCode ? (
                                                        <Check size={15} />
                                                    ) : (
                                                        <Copy size={15} />
                                                    )}
                                                </button>

                                                <button
                                                    className="table-action"
                                                    title="Show QR code"
                                                    onClick={() => onQr(item)}
                                                >
                                                    <QrCode size={16} />
                                                </button>

                                                <a
                                                    className="table-action"
                                                    title="Open link"
                                                    href={getShortUrl(item.shortCode)}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                >
                                                    <ExternalLink size={15} />
                                                </a>

                                                <button
                                                    className="table-action danger"
                                                    title="Delete link"
                                                    onClick={() => onDelete(item)}
                                                >
                                                    <Trash2 size={15} />
                                                </button>

                                            </div>
                                        </td>

                                    </tr>
                                );
                            })
                        )}

                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            <div className="table-footer">

                <span>
                    Page {pagination?.currentPage || page} of{" "}
                    {Math.max(1, pagination?.totalPages || 1)}
                </span>

                <div className="pagination">

                    <button
                        className="icon-button"
                        disabled={page <= 1 || loading}
                        onClick={() => onPageChange(page - 1)}
                        aria-label="Previous page"
                    >
                        <ChevronLeft size={17} />
                    </button>

                    <span className="page-current">
                        {page}
                    </span>

                    <button
                        className="icon-button"
                        disabled={!pagination?.hasNextPage || loading}
                        onClick={() => onPageChange(page + 1)}
                        aria-label="Next page"
                    >
                        <ChevronRight size={17} />
                    </button>

                </div>
            </div>

        </section>
    );
}
