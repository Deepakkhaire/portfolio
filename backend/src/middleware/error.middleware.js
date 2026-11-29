
const errorHandler = (error, req, res, next) => {
    console.log(error);

    if (error.name === 'validationError') {
        return res.status(400).json({
            success: false,
            message: 'database validation failed'
        })
    }

    if (error.name === 'CastError') {
        return res.status(400).json({
            success: false,
            message: 'Invalid resource ID'
        });
    }

    if (error.code === 11000) {
        return res.status(409).json({
            success: false,
            message: 'Duplicate value already exists'
        });
    }

    res.status(500).json({
        success: false,
        message: 'Internal server error'
    });
}

export default errorHandler;