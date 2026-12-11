import type {Post} from "../../models/DPosts.ts";
import type {FC} from "react";
import {renderFields} from "../../functions/reanderFields.tsx";

type DPostCompProps = {
    post: Post;
}

export const DPostComp:FC<DPostCompProps> = ({post}) => {
    return <div>{renderFields(post)}<hr/></div>;
};