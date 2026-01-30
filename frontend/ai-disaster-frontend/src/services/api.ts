import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

export const predictFlood = (data: any) => API.post("/predict/flood", data);
export const predictCyclone = (data: any) => API.post("/predict/cyclone", data);
export const predictEarthquake = (data: any) => API.post("/predict/earthquake", data);
export const predictHeatwave = (data: any) => API.post("/predict/heatwave", data);
export const predictWildfire = (data: any) => API.post("/predict/wildfire", data);
