import { uploadConfig } from '../config/multer.config.js';

export const uploadSingle = (fieldName) => uploadConfig.single(fieldName);
export const uploadArray = (fieldName, maxCount) => uploadConfig.array(fieldName, maxCount);
export const uploadFields = (fields) => uploadConfig.fields(fields);
