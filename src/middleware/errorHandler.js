function errorHandler(error, req, res, next) {
    if (res.headersSent) {
        return next(error);
    }

    if (error.type === 'entity.parse.failed') {
        return res.status(400).json({
            error: {
                status: 400,
                message: 'Invalid JSON in request body'
            }
        });
    }

    console.error(error.stack || error);

    res.status(500).json({
        error: {
            status: 500,
            message: 'Internal server error',
            requestId: req.id
        }
    });
}

module.exports = errorHandler;