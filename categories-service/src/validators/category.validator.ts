// src/validators/category.validator.ts
import Joi from "joi";

export const createCategorySchema = Joi.object({
  name: Joi.string().required(),
  slug: Joi.string().required(),
  icon: Joi.string().optional(),
  description: Joi.string().optional(),
});

export const createSubCategorySchema = Joi.object({
  category: Joi.string().required(),
  name: Joi.string().required(),
  slug: Joi.string().required(),
});


export const updateCategorySchema = Joi.object({
  name: Joi.string().optional(),
  slug: Joi.string().optional(),
  icon: Joi.string().optional(),
  description: Joi.string().optional(),
  isActive: Joi.boolean().optional(),
});
