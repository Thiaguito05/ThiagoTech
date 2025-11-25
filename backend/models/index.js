const sequelize = require('../config/db');

const User = require('./User');
const News = require('./News');
const Contact = require('./Contact');

module.exports = {sequelize, User, News, Contact};
