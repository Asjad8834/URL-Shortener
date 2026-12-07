
import { useState } from "react";
import {
    Link2,
    ArrowUpRight,
    LoaderCircle
} from "lucide-react";

export default function UrlForm({ onShorten }) {

    const [url, setUrl] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function handleSubmit(e) {
        e.preventDefault();

        setError("");

        if (!url.trim()) {
            setError("Please enter a URL.");
            return;
        }

        // Validate URL format and protocol
        try {
            const parsedUrl = new URL(url.trim());

            if (
                parsedUrl.protocol !== "http:" &&
                parsedUrl.protocol !== "https:"
            ) {
                throw new Error();
            }

        } catch {
            setError("Please enter a valid HTTP or HTTPS URL.");
            return;
        }

        try {
            setLoading(true);

            // Call the parent component's shortening function
            await onShorten(url.trim());

            setUrl("");

        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.message ||
                "Unable to shorten URL."
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <form className="url-form" onSubmit={handleSubmit}>

            <div className="url-input-wrap">
                <Link2 size={19} />

                <input
                    type="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="Paste your long URL here..."
                    aria-label="Original URL"
                    disabled={loading}
                />
            </div>

            <button
                type="submit"
                className="btn btn-primary shorten-button"
                disabled={loading || !url.trim()}
            >
                {loading ? (
                    <>
                        <LoaderCircle size={17} className="spin" />
                        Shortening...
                    </>
                ) : (
                    <>
                        Shorten URL
                        <ArrowUpRight size={17} />
                    </>
                )}
            </button>

            {error && (
                <p className="form-error">
                    {error}
                </p>
            )}

        </form>
    );
}
