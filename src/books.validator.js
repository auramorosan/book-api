// define reglas de validación
const Joi = require('joi');

exports.createBookSchema = Joi.object({
  title: Joi.string().min(2).required(),
  author: Joi.string().min(2).required(),
  isRead: Joi.boolean().optional()
});
