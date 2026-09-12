//Require the Dotenv Library
//const dotenv = require("dotenv").config();

//Development Environment
const development = {
	name: process.env.NODE_ENV || 'development',
	db: process.env.MONGO_URI || 'mongodb://mongo:27017/todo_list',
	db_name: process.env.DB_NAME || 'As per the MongoDB DB Name',
	deployment: process.env.DEPLOYMENT || 'local',
};

//Production Environment

module.exports = development;
