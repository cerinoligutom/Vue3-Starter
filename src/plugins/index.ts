import type { App } from 'vue';
import { initFluent } from './fluent';
import { initRegle } from './regle';

export default (app: App<Element>) => {
  initFluent(app);
  initRegle(app);
};
