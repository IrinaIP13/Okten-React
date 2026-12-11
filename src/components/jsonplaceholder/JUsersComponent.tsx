import {useEffect, useState} from "react";
import type {JUser} from "../../models/JUser.ts";
import {JUserComp} from "./JUserComp.tsx";
import {jUserService} from "../../services/api.service.ts";

export const JUsersComponent = () => {

    const [users, setUsers] = useState<JUser[]>([]);

    useEffect(() => {
        jUserService.getJUsers().then((allUsers) => setUsers(allUsers));
    }, []);

    return (
        <>
            {
                users.map((user) => <JUserComp key={user.id} user={user} />)
            }
        </>
    );
};