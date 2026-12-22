import type { App } from 'vue';

export const initRegle = async (app: App<Element>) => {
  // The plugin only adds the devtools. Loading it in production would put Regle in the bundle of every page.
  if (import.meta.env.DEV) {
    const { RegleVuePlugin } = await import('@regle/core');

    app.use(RegleVuePlugin);
  }
};
