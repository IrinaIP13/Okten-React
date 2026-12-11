import type {JPost} from "../../models/JPost.ts";
import type {FC} from "react";
import {renderFields} from "../../functions/reanderFields.tsx";

type JPostProps = {
    post: JPost
}

export const JPostComp: FC<JPostProps> = ({post}) => {
    return <div>{renderFields(post)}<hr/></div>;
};