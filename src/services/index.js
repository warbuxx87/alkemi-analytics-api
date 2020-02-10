const addresses = require('./addresses/addresses.service.js');
const reserves = require('./reserves/reserves.service.js');
const reserve = require('./reserve/reserve.service.js');
// eslint-disable-next-line no-unused-vars
module.exports = function (app) {
  app.configure(addresses);
  app.configure(reserves);
  app.configure(reserve);
};
