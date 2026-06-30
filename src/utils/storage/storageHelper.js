export class StorageHelper {
  static getFileExtension(filename) {
    return filename.split('.').pop();
  }
}
