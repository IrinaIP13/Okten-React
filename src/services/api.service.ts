import type {JUser} from "../models/JUser.ts";

export const jUserService = {
    getJUsers: async(): Promise<JUser[]> => {
        return await fetch('https://jsonplaceholder.typicode.com/users')
            .then(res => res.json())
    }
}