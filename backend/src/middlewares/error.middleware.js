function error(error, req, res, next){

  // Log the error
  console.error("Error:", error);

  // Determine the status code
  const statusCode = error.statusCode || 500;

  // Determine error message
  const message = error.message || "Internal server error"

  // Send response
  res.status(statusCode).json({
    success: false,
    message: message
  })

}

export default { error };