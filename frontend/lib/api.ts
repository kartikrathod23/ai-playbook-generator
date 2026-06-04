import axios from "axios";

export const api = axios.create({
  baseURL: "https://ai-playbook-generator.onrender.com/api"
});