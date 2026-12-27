function validate(validateFunction, isPartial = false) {
    return function (req, res, next) {
        const errors = validateFunction(req.body, isPartial);

        if (errors.length > 0) {
            return res.status(400).json({
                error: {
                    status: 400,
                    message: 'Validation failed',
                    details: errors
                }
            });
        }

        next();
    };
}

module.exports = validate;