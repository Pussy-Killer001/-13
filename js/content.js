import { loadServices } from "./services.js";
import { loadProjects } from "./projects.js";
import { loadReviews } from "./reviews.js";

export async function reload() {
  return Promise.allSettled([loadServices(), loadProjects(), loadReviews()]);
}