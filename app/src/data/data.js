export class Api {
  static async getPosts(index) {
    const data = await fetch(`/api/posts?index=${index}`, {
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
