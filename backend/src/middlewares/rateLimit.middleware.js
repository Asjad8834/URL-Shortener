import rateLimit from "express-rate-limit";

// Rate limiter for URL creation
const createUrlLimiter = rateLimit({

    // Time window: 15 minutes
    windowMs: 15 * 60 * 1000,

    // Maximum requests allowed per IP within the window
    limit: 10,

    // Include standard rate-limit headers in the response
    standardHeaders: "draft-8",

    // Disable legacy headers
    legacyHeaders: false,

    // Custom response when the limit is exceeded
    message: {
        success: false,
        message: "Too many URL creation requests. Please try again later."
    }
});

export default {
    createUrlLimiter
};