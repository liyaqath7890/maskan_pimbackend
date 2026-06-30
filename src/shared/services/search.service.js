export class SearchService {
  static async search(index, query, filters = {}) {
    console.log(`Searching in index ${index} for query: ${query}`);
    return [];
  }

  static async indexDocument(index, id, document) {
    console.log(`Indexing document ${id} in index ${index}`);
    return true;
  }
}
