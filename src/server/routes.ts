import { Router } from "express";
import { AuthRoutes } from "../modules/auth/presentation/routes";



export class AppRoutes {

    static get routes(){

        const router = Router();

        router.use('/users', AuthRoutes.routes)

        return router;
    }

}