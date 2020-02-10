const assert = require('assert');
const app = require('../../src/app');

describe('\'reserves\' service', () => {
  it('registered the service', () => {
    const service = app.service('reserves');

    assert.ok(service, 'Registered the service');
  });
});
