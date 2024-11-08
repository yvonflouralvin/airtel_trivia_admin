// The file contents for the current environment will overwrite these during build.
// The build system defaults to the dev environment which uses `environment.ts`, but if you do
// `ng build --env=prod` then `environment.prod.ts` will be used instead.
// The list of which env maps to which file can be found in `.angular-cli.json`.

export const environment = {
  production: false,
  baseUrl: 'https://backend.airtelquiz.airtel.cd/api/v1',
  baseUrlD: 'https://backend.airtelquiz.airtel.cd/api/dashboard',
  socketUrl:'https://backend.airtelquiz.airtel.cd'
  // baseUrl: 'http://41.243.25.142:3001/api/v1',
  // baseUrlD: 'http://41.243.25.142:3001/api/dashboard',
  // socketUrl:'http://41.243.25.142:3001'
};
