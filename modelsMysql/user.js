const Sequelize = require( 'sequelize');
const sequelize = require('./db');
const database = require('./db');

const User = database.define('user', {
    id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true
    },
    username: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true
    },
    name: {
        type: Sequelize.STRING,
        allowNull: false
    },
    lastname: {
        type: Sequelize.STRING,
        allowNull: false
    },
    email: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true
    },
    password: {
        type: Sequelize.STRING,
        allowNull: false
    },
    resetID: Sequelize.STRING,
    access: Sequelize.INTEGER,
    active: {
        type: Sequelize.BOOLEAN,
        allowNull: false
    }
})

module.exports = User;
// hashed for hnsa665 sha1$d02eee3d$1$5699bd21a43219fd02180c09b8b9a0464d6e22e7