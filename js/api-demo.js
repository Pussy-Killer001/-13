import { requestJSON } from "./api.js";

const base = "https://jsonplaceholder.typicode.com/posts";
const headers = { "Content-Type": "application/json; charset=UTF-8" };
const post = { title: "Demo", body: "Text", userId: 1 };

export async function runCrudDemo() {
  const got = await requestJSON(`${base}/1`);
  console.log("GET:", got);

  for (const method of ["POST", "PUT", "PATCH"]) {
    const url = method === "POST" ? base : `${base}/1`;
    const body = method === "PATCH" ? { title: "New" } : post;
    const res = await requestJSON(url, {
      method,
      headers,
      body: JSON.stringify(body)
    });
    console.log(`${method}:`, res);
  }

  const deleted = await requestJSON(`${base}/1`, { method: "DELETE" });
  console.log("DELETE:", deleted);
  return { got, deleted };
}