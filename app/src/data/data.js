export class Api {
    static async get() {
       const data = await fetch("/api/posts", {
            "method": "GET",   
        })
        const result = await data.json()
        console.log(result)
        return result
    }
    static post() {}
    static create() {}
}