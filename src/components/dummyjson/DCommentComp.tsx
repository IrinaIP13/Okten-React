import type {Comment} from "../../models/DComments";
import type {FC} from "react";
import {renderFields} from "../../functions/reanderFields.tsx";

type DCommentCompProps = {
    comment: Comment;
};

export const DCommentComp:FC<DCommentCompProps> = ({comment}) => {
    return <div>{renderFields(comment)}<hr/></div>;
};