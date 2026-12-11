import {useEffect, useState} from "react";
import type {JComment} from "../../models/JComment.ts";
import {jCommentService} from "../../services/api.service.ts";
import {JCommentComp} from "./JCommentComp.tsx";

export const JCommentsComponent = () => {

    const [comments, setComments] = useState<JComment[]>([]);

    useEffect(() => {
        jCommentService.getComments().then(allComments => setComments(allComments));
    }, []);

    return (
        <>
            {
                comments.map((comment) => <JCommentComp key={comment.id} comment={comment} />)
            }
        </>
    );
};