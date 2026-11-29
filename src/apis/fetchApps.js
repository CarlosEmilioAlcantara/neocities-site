import { apps } from "../stores/apps/apps.js";
import { fetchAPI } from "./fetchAPI.js";

export const fetchApps = async () => {
  try {
    const data = await fetchAPI(apps, true);
    return data;
  } catch (err) {
    console.log(error);
  }
}
