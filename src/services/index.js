const reserve = require('./reserve/reserve.service.js');
const address = require('./address/address.service.js');
// eslint-disable-next-line no-unused-vars
module.exports = function (app) {
  app.configure(reserve);
  app.configure(address);
};
