import { Link } from "#components";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  //Définis l'url de mon API
  runtimeConfig: {
    public: {
      API_URL: 'http://127.0.0.1:3001'  // variable accessible côté client
    },
  }
})