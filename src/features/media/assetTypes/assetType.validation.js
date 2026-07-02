import { body, param } from 'express-validator';

export const createValidation = [
  body('code').isString().trim().notEmpty(),
  body('name').isString().trim().notEmpty()
];

export const updateValidation = [
  param('id').isUUID(),
  body('name').optional().isString().trim()
];

export const deleteValidation = [
  param('id').isUUID()
];

export const getByIdValidation = [
  param('id').isUUID()
];
