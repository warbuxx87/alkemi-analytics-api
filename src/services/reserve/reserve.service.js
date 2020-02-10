// Initializes the `reserve` service on path `/reserve`
const { Reserve } = require('./reserve.class');
const createModel = require('../../models/reserve.model');
const hooks = require('./reserve.hooks');

module.exports = function (app) {
  const options = {
    Model: createModel(app),
    paginate: app.get('paginate')
  };

  // Initialize our service with any options it requires
  app.use('/reserve', new Reserve(options, app));

  // Get our initialized service so that we can register hooks
  const service = app.service('reserve');

  service.hooks(hooks);
};
