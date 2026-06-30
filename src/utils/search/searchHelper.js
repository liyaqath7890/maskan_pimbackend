export class SearchHelper {
  static buildSearchQuery(keywords) {
    return keywords.split(' ').map(word => `%${word}%`).join(' ');
  }
}
