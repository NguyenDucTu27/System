import express from 'express';
import configViewEngine from './configs/viewEngine.js';
import initWebRoute from './routes/web.js';

const app = express();
const port = process.env.PORT || 1002;

configViewEngine(app);
initWebRoute(app);

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});