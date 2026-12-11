import type {JUser} from "../../models/JUser";
import type {FC} from "react";
import {renderFields} from "../../functions/reanderFields.tsx";

type Props = {
    user: JUser
}

export const JUserComp: FC<Props> = ({user}) => {
    return <div>{renderFields(user)}<hr/></div>;
};