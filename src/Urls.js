import {API_KEY} from './Constants/Constants'
export const trending = `trending/all/week?api_key=${API_KEY}&language=en-US`
export const movies = `discover/movie?api_key=${API_KEY}&with_genres=28`
export const drama = `discover/movie?api_key=${API_KEY}&with_genres=18`
export const tvshows = `discover/movie?api_key=${API_KEY}&with_genres=99`
export const romance = `discover/movie?api_key=${API_KEY}&with_genres=10749`
export const documentary = `discover/movie?api_key=${API_KEY}&with_genres=99`
