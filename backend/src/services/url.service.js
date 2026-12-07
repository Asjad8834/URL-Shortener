// We could have written this part inside the controller as well but we are using a sepearte service layer as to not overcrowd the controllers and to keep things smooth and by doing this we can build upon it as well by later using redis and also other things as well


import crypto from "crypto";
import urlModel from "../models/url.model.js";
import config from "../config/config.js";
import { getDefaultHighWaterMark } from "stream";



// Generate an 8-character URL-safe short code
function generateShortCode() {
    return crypto.randomBytes(6).toString("base64url");
}

// Create a shortened URL with collision handling
async function createShortUrl(originalUrl) {

  // Check whether this URL has already been shortened
    const existingUrl = await urlModel.findOne({ originalUrl });

    if (existingUrl) {
        return {
            originalUrl: existingUrl.originalUrl,
            shortCode: existingUrl.shortCode,
            shortUrl: `${config.BASE_URL}/${existingUrl.shortCode}`,
            clickCount: existingUrl.clickCount,
            createdAt: existingUrl.createdAt
        };
    }

    const maxRetries = 5;

    for (let attempt = 1; attempt <= maxRetries; attempt++) {

        const shortCode = generateShortCode();

        try {

            // Attempt to save the URL mapping
            const newUrl = await urlModel.create({
                originalUrl,
                shortCode
            });

            // Generate the complete short URL
            const shortUrl = `${config.BASE_URL}/api/urls/${newUrl.shortCode}`;

            // Return the created URL details
            return {
                originalUrl: newUrl.originalUrl,
                shortCode: newUrl.shortCode,
                shortUrl,
                clickCount: newUrl.clickCount,
                createdAt: newUrl.createdAt
            };

        } catch (error) {

            // Retry only when a duplicate key error occurs
            if (error.code === 11000 && attempt < maxRetries) {
                continue;
            }

            // If all retries fail, return a meaningful error
            if (error.code === 11000) {
                const retryError = new Error(
                    "Unable to generate a unique short code. Please try again."
                );

                retryError.statusCode = 503;
                throw retryError;
            }

            // Forward all other errors
            throw error;
        }
    }
}




async function getUrlByShortCode(shortCode) {

    // Find the URL document using its short code
    const url = await urlModel.findOne({ shortCode });

    // Return null if no matching URL exists
    if (!url) {
        return null;
    }

    // Return the matching URL document
    return url;
}



// Increment click count and update last visited timestamp
async function trackUrlClick(shortCode) {

    const url = await urlModel.findOneAndUpdate(
        { shortCode },
        {
            $inc: { clickCount: 1 },
            $set: { lastVisitedAt: new Date() }
        },
        { new: true }
    );

    return url;
}


// Retrieve all shortened URLs
// Retrieve URLs with pagination
async function getAllUrls(page = 1, limit = 10) {

    // Calculate how many documents to skip
    const skip = (page - 1) * limit;

    // Fetch URLs and total document count simultaneously
    const [urls, totalUrls] = await Promise.all([
        urlModel.find()
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit),

        urlModel.countDocuments()
    ]);

    return {
        urls,
        totalUrls
    };
}


// Delete a shortened URL
async function deleteUrl(shortCode) {

    // Find the URL and delete it from MongoDB
    const deletedUrl = await urlModel.findOneAndDelete({ shortCode });

    // Return the deleted document, or null if not found
    return deletedUrl;
}



// Export service functions
export default {
    generateShortCode,
    createShortUrl,
    getUrlByShortCode,
    trackUrlClick,
    getAllUrls,
    deleteUrl
};
