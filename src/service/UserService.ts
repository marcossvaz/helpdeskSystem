import type { IUserCreateSchema } from "../schemas/UserSchema.js";
import type { Role } from "../generated/prisma/enums.js";
import type { UserRepository } from "../repository/UserRepository.js";
import type { AgentStatus } from "../schemas/agentSchemas.js";
import { AppError } from "../utils/AppError.js";
import { generateHash } from "../utils/hash.js";

export class UserService {

    constructor(private readonly _userRepository: UserRepository) { }

    async create(data: IUserCreateSchema) {

        const existingUser = await this._userRepository.findByEmail(data.email);

        if(existingUser) throw new AppError("Já existe email com esse usuário", 409);

        const hashPassword = await generateHash(data.password);

        const userCreate = {...data, password: hashPassword};

        const result = this._userRepository.create(userCreate);
        return result;
    }

    async findByEmail (email: string) {
        return await this._userRepository.findByEmail(email)
    }

    async findById (id: string) {
        const findUser = await this._userRepository.findById(id);

        if(!findUser) throw new AppError("Algo de errado com usuário", 404);

        return await this._userRepository.findById(id);
    }

    async updateAgentStatus(userId: string, role: Role, status: AgentStatus) {
        if(!['AGENT', 'TEAM_LEAD'].includes(role)) {
            throw new AppError("Acesso negado", 403);
        }

        return await this._userRepository.updateAgentStatus(userId, status);
    }
}