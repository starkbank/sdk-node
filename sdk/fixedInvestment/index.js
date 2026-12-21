const fixedInvestment = require('./fixedInvestment.js');
const position = require('./position/position.js');

exports.log = require('./log');
exports.create = fixedInvestment.create;
exports.patch = fixedInvestment.patch;
exports.get = fixedInvestment.get;
exports.query = fixedInvestment.query;
exports.page = fixedInvestment.page;
exports.position = fixedInvestment.position;
exports.FixedInvestment = fixedInvestment.FixedInvestment;
exports.Position = position.Position;
exports.Log = exports.log.Log;
