
import { Share2, Copy, Check } from "lucide-react";
import { useState } from "react";

export default function ShareButton({ url }) {
    const [copied, setCopied] = useState(false);

    async function handleShare() {
        const shareData = {
            title: "Check out this link!",
            text: "Here's a shortened link created with ShortIt:",
            url,
        };

        try {
            if (navigator.share && navigator.canShare?.(shareData)) {
                await navigator.share(shareData);
            } else {
                await navigator.clipboard.writeText(url);

                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
            }
        } catch (error) {
            if (error.name !== "AbortError") {
                try {
                    await navigator.clipboard.writeText(url);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2000);
                } catch {
                    alert("Unable to share or copy the link.");
                }
            }
        }
    }

    return (
        <button
            type="button"
            className="share-button"
            onClick={handleShare}
            title="Share short URL"
        >
            {copied ? (
                <>
                    <Check size={16} />
                    <span>Copied</span>
                </>
            ) : (
                <>
                    <Share2 size={16} />
                    <span>Share</span>
                </>
            )}
        </button>
    );
}
