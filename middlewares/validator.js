const Joi = require('joi');

const noteSchema = Joi.object({
    title: Joi.string().min(5).required(),
    content: Joi.string().min(20).required(),
    category: Joi.string().optional(),
    tags: Joi.array().items(Joi.string()).optional(),
    status: Joi.string().valid('draft').default('draft')
});

const validateNote = (req, res, next) => {
    const { error, value } = noteSchema.validate(req.body);

    if (error) {
        return res.status(400).json({
            success: false,
            message: error.details.map(detail => detail.message)
        });
    }

    req.body = value;

    next();
};

module.exports = validateNote;
