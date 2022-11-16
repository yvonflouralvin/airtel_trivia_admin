import { Role } from "./role";

export class User {
    id: number;
    name: string;
    password: string;
    role_type: Role;
    status: string;
    // role: Role;
    // token?: string;
}