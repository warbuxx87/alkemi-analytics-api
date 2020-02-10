// Initializes the `reserves` service on path `/reserves`
const { Reserves } = require('./reserves.class');
const createModel = require('../../models/reserves.model');
const hooks = require('./reserves.hooks');

module.exports = function (app) {
  const options = {
    Model: createModel(app),
    paginate: app.get('paginate')
  };

  // Initialize our service with any options it requires
  app.use('/reserves', new Reserves(options, app));

  // Get our initialized service so that we can register hooks
  const service = app.service('reserves');

  service.hooks(hooks);
};
