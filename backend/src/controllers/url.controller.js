
import urlService from "../services/url.service.js";
import config from "../config/config.js";



async function createShortUrl(req, res, next) {
    try {

        // Extract original URL from request body
        const { originalUrl } = req.body;

        // Check if URL is provided and is a string
        if (!originalUrl || typeof originalUrl !== "string") {
            const error = new Error("Original URL is required");
            error.statusCode = 400;
            throw error;
        }

        // Remove unnecessary whitespace
        const trimmedUrl = originalUrl.trim();

        // Validate URL format and protocol
        try {
            const parsedUrl = new URL(trimmedUrl);

            if (!["http:", "https:"].includes(parsedUrl.protocol)) {
                throw new Error("Invalid protocol");
            }

        } catch {
            const error = new Error(
                "Please provide a valid URL starting with http:// or https://"
            );
            error.statusCode = 400;
            throw error;
        }

        // Call service layer to create shortened URL
        const result = await urlService.createShortUrl(trimmedUrl);

        // Send successful response
        return res.status(201).json({
            success: true,
            message: "URL shortened successfully",
            data: result
        });

    } catch (error) {

        // Forward errors to centralized error middleware
        next(error);
    }
}



async function redirectUrl(req, res, next) {
    try {

        // Extract short code from URL parameters
        const { shortCode } = req.params;

        // Find URL and update click analytics
        const url = await urlService.trackUrlClick(shortCode);

        // Handle invalid or non-existent short codes
        if (!url) {
            const error = new Error("Short URL not found");
            error.statusCode = 404;
            throw error;
        }

        // Redirect browser to original URL
        return res.redirect(302, url.originalUrl);

    } catch (error) {
        next(error);
    }
}



// Get all shortened URLs
// Get all shortened URLs with pagination
async function getAllUrls(req, res, next) {
    try {

        // Extract pagination parameters from query
        const page = Math.max(1, parseInt(req.query.page) || 1);
        const limit = Math.min(
            100,
            Math.max(1, parseInt(req.query.limit) || 10)
        );

        // Retrieve paginated URLs
        const { urls, totalUrls } = await urlService.getAllUrls(page, limit);

        // Calculate pagination metadata
        const totalPages = Math.ceil(totalUrls / limit);

        return res.status(200).json({
            success: true,
            message: "URLs retrieved successfully",
            pagination: {
                currentPage: page,
                limit,
                totalUrls,
                totalPages,
                hasNextPage: page < totalPages,
                hasPreviousPage: page > 1
            },
            data: urls
        });

    } catch (error) {
        next(error);
    }
}


// Get details of a shortened URL
async function getUrlDetails(req, res, next) {
    try {

        // Extract short code from URL parameters
        const { shortCode } = req.params;

        // Retrieve URL details through the service layer
        const url = await urlService.getUrlByShortCode(shortCode);

        // Handle non-existent short codes
        if (!url) {
            const error = new Error("Short URL not found");
            error.statusCode = 404;
            throw error;
        }

        // Return URL details
        return res.status(200).json({
            success: true,
            message: "URL details retrieved successfully",
            data: {
                originalUrl: url.originalUrl,
                shortCode: url.shortCode,
                shortUrl: `${config.BASE_URL}/${url.shortCode}`,
                clickCount: url.clickCount,
                lastVisitedAt: url.lastVisitedAt,
                createdAt: url.createdAt
            }
        });

    } catch (error) {
        next(error);
    }
}


// Delete a shortened URL
async function deleteUrl(req, res, next) {
    try {

        // Extract short code from URL parameters
        const { shortCode } = req.params;

        // Call service layer to delete the URL
        const deletedUrl = await urlService.deleteUrl(shortCode);

        // Handle non-existent short codes
        if (!deletedUrl) {
            const error = new Error("Short URL not found");
            error.statusCode = 404;
            throw error;
        }

        // Send successful deletion response
        return res.status(200).json({
            success: true,
            message: "Short URL deleted successfully",
            data: {
                shortCode: deletedUrl.shortCode,
                originalUrl: deletedUrl.originalUrl
            }
        });

    } catch (error) {
        next(error);
    }
}


export default { createShortUrl, redirectUrl, getAllUrls, getUrlDetails, deleteUrl };


