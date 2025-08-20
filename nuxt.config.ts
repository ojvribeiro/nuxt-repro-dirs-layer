// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  $meta: {
    name: "repro-layer",
  },

  components: {
    dirs: [
      {
        path: "#layers/repro-layer/app/components",
        pathPrefix: false,
      },
      {
        path: "~/components",
        pathPrefix: false,
      },
    ],
  },

  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
});
