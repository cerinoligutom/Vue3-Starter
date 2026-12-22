import routes from './routes';

export const initNotFoundModule: IModuleFn = ({ router }) => {
  routes.map((route) => router.addRoute(route));
};
