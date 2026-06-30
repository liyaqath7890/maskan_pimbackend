import dotenv from 'dotenv';
dotenv.config();

export const storageConfig = {
  provider: process.env.STORAGE_PROVIDER || 'local', // local, s3, azure, gcs
  local: {
    uploadDir: 'uploads/'
  },
  s3: {
    bucket: process.env.AWS_S3_BUCKET,
    region: process.env.AWS_REGION,
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
  }
};
