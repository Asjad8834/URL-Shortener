
import { AlertTriangle, X, Trash2 } from "lucide-react";

export default function DeleteModal({
    isOpen,
    url,
    onClose,
    onConfirm,
    loading = false,
}) {
    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div
                className="delete-modal glass-panel"
                onClick={(event) => event.stopPropagation()}
            >
                <button
                    className="modal-close"
                    onClick={onClose}
                    disabled={loading}
                >
                    <X size={19} />
                </button>

                <div className="delete-modal-icon">
                    <AlertTriangle size={25} />
                </div>

                <h2>Delete this link?</h2>

                <p>
                    Are you sure you want to delete this shortened URL?
                    This action cannot be undone.
                </p>

                {url?.shortCode && (
                    <div className="delete-modal-url">
                        <span>Short code</span>
                        <strong>{url.shortCode}</strong>
                    </div>
                )}

                <div className="delete-modal-actions">
                    <button
                        className="btn-secondary"
                        onClick={onClose}
                        disabled={loading}
                    >
                        Cancel
                    </button>

                    <button
                        className="btn-danger"
                        onClick={onConfirm}
                        disabled={loading}
                    >
                        <Trash2 size={16} />
                        {loading ? "Deleting..." : "Delete link"}
                    </button>
                </div>
            </div>
        </div>
    );
}
