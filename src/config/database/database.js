import { Sequelize } from "sequelize";

export const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './database.sqlite',
    logging: false
})

export async function authenticate() {
    try {
        await sequelize.authenticate();
        console.log('db Auth ok')
    } catch (error) {
        throw new Error('Authentication error', error);
    }
}

export async function sincronize() {
    try {
        await sequelize.sync()
        console.log('db Sync ok');
    } catch (error) {
        throw new Error('synchronization error');
    }
}