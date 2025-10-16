import express, { Application } from 'express';
import cors from 'cors';
import router from '../components/payment/paymentRouter';
import { errorHandler } from '../middlewares/errorHandler';
import logger from '../utils/logger';

class Server {

    private app: Application;
    private port: string;
    private apiPaths = {
        api: '/api/' + process.env.API_VERSION,
    }

    constructor() {
        this.app  = express();
        this.port = process.env.PORT || '8000';

        this.middlewares();
        this.routes();
    }

    middlewares() {
       
        this.app.use( cors() );
        this.app.use( express.json() );
        this.app.use( errorHandler );
    }

    routes() {
        this.app.use( this.apiPaths.api, router );
    }

    listen() {
        this.app.listen( this.port, () => {
            logger.info('Server running on port ' + this.port );
        });
    }
}

export default Server;