const assert = require('assert');
const app = require('../../src/app');

describe('\'reserve\' service', () => {
  it('registered the service', () => {
    const service = app.service('reserve');

    assert.ok(service, 'Registered the service');
  });
});
