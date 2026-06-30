import fs from 'fs';
import path from 'path';

export class UploadService {
  static async saveFile(file) {
    console.log('Uploading file: ' + file.originalname);
    return {
      filename: file.filename,
      path: file.path,
      mimetype: file.mimetype,
      size: file.size
    };
  }

  static async deleteFile(filePath) {
    try {
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
        return true;
      }
      return false;
    } catch (e) {
      console.error('Failed to delete file:', e);
      return false;
    }
  }
}
