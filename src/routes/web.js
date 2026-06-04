import express from 'express';

const router = express.Router();
/**
 * 
 * @param {*} app 
 */
const initWebRoute = (app) => {
    router.get('/', (req, res) => {
        return res.render('home.ejs');
    });
    app.use(router);
};

export default initWebRoute;