import {useEffect, useState} from "react";
import {dCommentsService} from "../../services/api.service.ts";
import {DCommentComp} from "./DCommentComp.tsx";
import type {Comment} from "../../models/DComments.ts";

export const DCommentsComponent = () => {

    const [comments, setComments] = useState<Comment[]>([]);

    useEffect(() => {
        dCommentsService.getComments().then(allComments => setComments(allComments));
    }, []);

    return (
        <>
            {
                comments.map((comment) => <DCommentComp key={comment.id} comment={comment} />)
            }
        </>
    );
};