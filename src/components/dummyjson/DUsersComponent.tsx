import {useEffect, useState} from "react";
import type {User} from "../../models/DUsers.ts";
import {dUsersService} from "../../services/api.service.ts";
import {DUserComp} from "./DUserComp.tsx";

export const DUsersComponent = () => {

    const [users, setUsers] = useState<User[]>([]);

    useEffect(() => {
        dUsersService.getUsers().then(allUsers => setUsers(allUsers));
    }, []);

    return (
        <>
            {
                users.map((user) => <DUserComp key={user.id} user={user} />)
            }
        </>
    );
};