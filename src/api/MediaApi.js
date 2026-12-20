import axios from "axios"; // axios are used to fetch api
// import { data } from "react-router-dom";

// //now import generated keys(unsplash_key, pixabay_key)
const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_KEY;
const COVERR_KEY = import.meta.env.VITE_COVERR_KEY;

// If we dont pass any keys inside resp beside url, it will throw an error(u can see in App.jsx)
export async function fetchPhotos(query, page = 1, per_page = 10) {
  const resp = await axios.get("https://api.unsplash.com/search/photos", {
    // in params we have passed "query" => here "query" simply means the search term that the user wants to search for.(go to App.jsx)

    // here page and per_page are imp params => no.of pages and no.of photos per page are mandatory for feteching data
    params: { query, page, per_page },

    // here the actual keys are getting passed
    // UNSPLASH_KEY is passed, now we can fetch "cats" related images
    // This is the method to fetch api data
    headers: { Authorization: `Client-ID ${UNSPLASH_KEY}` }
  });
  return resp.data;
}
  

