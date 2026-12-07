import express from "express";
import urlController from "../controllers/url.controller.js";
import rateLimitMiddleware from "../middlewares/rateLimit.middleware.js";

const urlRouter = express.Router();

/**
 * @description Create a short Url
 * @route /api/urls/shorten
 * @access Public
 */
urlRouter.post("/shorten", rateLimitMiddleware.createUrlLimiter, urlController.createShortUrl);

/**
 * @description Get details of a shortened URL
 * @route GET /api/urls/:shortCode/details
 * @access Public
 */
urlRouter.get("/:shortCode/details", urlController.getUrlDetails);


/**
 * @description Redirect to original URL
 * @route GET /:shortCode
 * @access Public
 */
urlRouter.get("/:shortCode", urlController.redirectUrl);


/**
 * @description Get all shortened urls
 * @route GET /api/urls
 * @access Public
 */
urlRouter.get("/", urlController.getAllUrls);


/**
 * @description Delete a shortened URL
 * @route DELETE /api/urls/:shortCode
 * @access Public
 */
urlRouter.delete("/:shortCode", urlController.deleteUrl);



export default urlRouter;
