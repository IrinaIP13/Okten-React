import type {FC} from "react";
import type {User} from "../../models/DUsers.ts";
import {renderFields} from "../../functions/reanderFields.tsx";

type DUsersProps = {
    user: User;
};

export const DUserComp: FC<DUsersProps> = ({user}) => {
    return <div>{renderFields(user)}<hr/></div>;
};