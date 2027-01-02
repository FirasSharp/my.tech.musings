export class Api {
  static async getPosts(index, searchQuery) {
    let path = `/api/posts?index=${index}`;
    if (searchQuery) {
      path = `${path}&search=${searchQuery}`;
    }
    const data = await fetch(path, {
      method: "GET",
    });
    const result = await data.json();
    return result;
  }
  static async getTotalPages(searchQuery) {
    let path = `/api/posts/count`;
    if (searchQuery) {
      path = `${path}?search=${searchQuery}`;
    }
    const data = await fetch(path, {
      method: "GET",
    });
    const result = await data.json();
    return result["total_pages"];
  }

  static async getTags() {
    const data = await fetch("/api/tags", {
      method: "GET",
    });
    return await data.json();
  }

  static async getCategories() {
    const data = await fetch("/api/categories", {
      method: "GET",
    });
    return await data.json();
  }
}
