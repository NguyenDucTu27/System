import express from 'express';
import homeController from '../controller/homeController.js';
const router = express.Router();
/**
 * 
 * @param {*} app 
 */
const initWebRoute = (app) => {
    router.get('/home', homeController.handleHelloWorld);
    router.get('/user', homeController.handleUserPage);
    router.get('/', (req, res) => {
        return res.send('Nguyen Duc Tu');
    });
    app.use(router);
};

export default initWebRoute;