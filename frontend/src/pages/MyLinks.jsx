
import { useEffect, useMemo, useState } from "react";
import { Search, Link2, QrCode } from "lucide-react";

import UrlTable from "../components/UrlTable";
import QRCodePreview from "../components/QRCodePreview";
import DeleteModal from "../components/DeleteModal";

import {
    getUrls,
    deleteUrl,
    getShortUrl,
} from "../services/api";

const PAGE_SIZE = 8;

export default function MyLinks() {
    const [urls, setUrls] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);

    const [selectedUrl, setSelectedUrl] = useState(null);
    const [deleteLoading, setDeleteLoading] = useState(false);

    const [qrUrl, setQrUrl] = useState("");

    async function fetchUrls() {
        try {
            setError("");

            const response = await getUrls();

            setUrls(
                Array.isArray(response?.data)
                    ? response.data
                    : []
            );
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to retrieve your links."
            );
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchUrls();
    }, []);

    const filteredUrls = useMemo(() => {
        const query = search.trim().toLowerCase();

        if (!query) return urls;

        return urls.filter((url) =>
            [
                url.originalUrl,
                url.shortCode,
                getShortUrl(url.shortCode),
            ]
                .filter(Boolean)
                .some((value) =>
                    value.toLowerCase().includes(query)
                )
        );
    }, [urls, search]);

    const totalPages = Math.max(
        1,
        Math.ceil(filteredUrls.length / PAGE_SIZE)
    );

    const currentPage = Math.min(page, totalPages);

    const visibleUrls = filteredUrls.slice(
        (currentPage - 1) * PAGE_SIZE,
        currentPage * PAGE_SIZE
    );

    async function handleDelete() {
        if (!selectedUrl) return;

        try {
            setDeleteLoading(true);

            await deleteUrl(selectedUrl.shortCode);

            setSelectedUrl(null);

            await fetchUrls();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to delete this link."
            );
        } finally {
            setDeleteLoading(false);
        }
    }

    function handleSearch(value) {
        setSearch(value);
        setPage(1);
    }

    return (
        <div className="page-container">

            {/* Heading and QR preview */}
            <section className="links-hero">
                <div className="links-hero-content">
                    <p className="eyebrow">YOUR COLLECTION</p>

                    <h1>My Links</h1>

                    <p className="page-description">
                        View and manage all your shortened URLs.
                    </p>

                    <div className="links-count">
                        <Link2 size={17} />
                        {urls.length} links
                    </div>
                </div>

                <div className="links-qr-area">
                    {qrUrl ? (
                        <QRCodePreview
                            url={qrUrl}
                            onClose={() => setQrUrl("")}
                        />
                    ) : (
                        <div className="qr-placeholder qr-placeholder-small">
                            <div className="qr-placeholder-icon">
                                <QrCode size={30} />
                            </div>

                            <h3>QR preview</h3>

                            <p>
                                Select the QR icon on any link to preview
                                its code here.
                            </p>
                        </div>
                    )}
                </div>
            </section>

            {error && (
                <div className="error-message">{error}</div>
            )}

            {/* Search */}
            <section className="links-toolbar glass-panel">
                <div className="search-box">
                    <Search size={18} />

                    <input
                        type="text"
                        placeholder="Search by URL or short code..."
                        value={search}
                        onChange={(event) =>
                            handleSearch(event.target.value)
                        }
                    />
                </div>
            </section>

            {/* Links table */}
            <section className="links-table-section glass-panel">
                {loading ? (
                    <div className="empty-state">
                        Loading links...
                    </div>
                ) : filteredUrls.length === 0 ? (
                    <div className="empty-state">
                        <Link2 size={32} />

                        <h3>No matching links</h3>

                        <p>
                            {search
                                ? "Try a different search term."
                                : "Create a shortened URL to see it here."}
                        </p>
                    </div>
                ) : (
                    <UrlTable
                        urls={visibleUrls}
                        loading={loading}
                        page={currentPage}
                        pagination={{
                            totalUrls: filteredUrls.length,
                            hasNextPage: currentPage < totalPages,
                            hasPrevPage: currentPage > 1,
                            totalPages,
                            currentPage,
                        }}
                        onPageChange={setPage}
                        onDelete={setSelectedUrl}
                        onQr={(item) => setQrUrl(getShortUrl(item.shortCode))}
                    />
                )}
            </section>

            {/* Delete confirmation */}
            <DeleteModal
                isOpen={Boolean(selectedUrl)}
                url={selectedUrl}
                onClose={() => setSelectedUrl(null)}
                onConfirm={handleDelete}
                loading={deleteLoading}
            />
        </div>
    );
}
