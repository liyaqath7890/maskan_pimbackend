import { body, param } from 'express-validator';

export const createValidation = [
  body('name')
    .optional()
    .isString()
    .trim()
    .withMessage('Name must be a string')
];

export const updateValidation = [
  param('id')
    .isUUID()
    .withMessage('Valid UUID is required'),
  body('name')
    .optional()
    .isString()
    .trim()
    .withMessage('Name must be a string')
];

export const deleteValidation = [
  param('id')
    .isUUID()
    .withMessage('Valid UUID is required')
];

export const getByIdValidation = [
  param('id')
    .isUUID()
    .withMessage('Valid UUID is required')
];
