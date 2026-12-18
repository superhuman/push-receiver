jest.mock('../src/gcm', () => ({
  register : jest.fn(async appId => ({ appId, token : 'gcm-token' })),
}));
jest.mock('../src/fcm', () => ({
  installFCM  : jest.fn(async () => ({ authToken : { token : 'auth-token' } })),
  registerFCM : jest.fn(async () => ({ fcm : { token : 'fcm-token' } })),
}));

const { register } = require('../src');

it('registers each GCM subscription with a fresh version 4 UUID', async () => {
  const first = await register({});
  const second = await register({});
  const appId = /^wp:receiver\.push\.com#[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
  expect(first.gcm.appId).toMatch(appId);
  expect(second.gcm.appId).toMatch(appId);
  expect(second.gcm.appId).not.toEqual(first.gcm.appId);
});
