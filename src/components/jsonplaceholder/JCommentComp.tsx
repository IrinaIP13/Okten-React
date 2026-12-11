import type {JComment} from "../../models/JComment.ts";
import {renderFields} from "../../functions/reanderFields.tsx";
import type {FC} from "react";

type JCommentCompProps = {
    comment: JComment;
}

export const JCommentComp: FC<JCommentCompProps> = ({comment}) => {
    return <div>{renderFields(comment)}<hr/></div>;
};