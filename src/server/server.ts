import express, { json } from 'express'
import { AppRoutes } from './routes';


export class Server {
    
    private app = express();

    start(){
        this.app.use(json());

        this.app.use('/', AppRoutes.routes);
        this.app.listen(3000, () => {
            console.log('Server is running on port 3000');
        });
    }

}