export const getBrowserStackCaps = () => ({
  browser: process.env.browser||'chrome',
  browser_version: 'latest',
  os: 'Windows',
  os_version: '11',

  name: 'Playwright Test',
  build: process.env.BROWSERSTACK_BUILD || 'build-1',
  project: process.env.BROWSERSTACK_PROJECT || 'project-1',

  'browserstack.username': process.env.BROWSERSTACK_USERNAME,
  'browserstack.accessKey': process.env.BROWSERSTACK_ACCESS_KEY,
});

export const hrmBaseUrl = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';
export const hrmUsername = 'Admin';
// Encrypted password generated using aes-256-cbc with key and IV (see cryptoUtils.ts)
export const hrmPasswordEncrypted = '1QwQnQn1QwQnQn1QwQnQnA=='; // Replace with your actual encrypted string