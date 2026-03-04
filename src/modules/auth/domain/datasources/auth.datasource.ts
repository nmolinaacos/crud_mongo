import { UserEntity } from "../entities/user.entity";


export interface AuthDatasource {
        createUser(name: string, email: string, password: string): Promise<UserEntity>;
}