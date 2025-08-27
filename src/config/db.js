import { Sequelize } from "sequelize";

const seq = new Sequelize('blog', 'postgres', 'anakpintar', {
    host: 'localhost',
    dialect: 'postgres',
});

export default seq;