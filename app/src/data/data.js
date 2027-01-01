export class Api {
  static async getPosts(index, searchQuery) {
    let path = `/api/posts?index=${index}`
    if(searchQuery) {
      path = `${path}&search=${searchQuery}`
    }
    const data = await fetch(path, {
      method: "GET",
    });
    const result = await data.json();
    return result;
  }
  static async getTotalPages() {
    const data = await fetch("/api/posts/count", {
      method: "GET",
    });
    const result = await data.json();
    return result["total_pages"];
  }
}
