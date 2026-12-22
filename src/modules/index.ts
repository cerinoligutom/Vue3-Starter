import { initAuthModule } from './auth';
import { initDemoModule } from './demo';
import { initNotFoundModule } from './not-found';

export default (opts: IModuleOptions) => {
  initAuthModule(opts);
  initDemoModule(opts);
  initNotFoundModule(opts);
};
