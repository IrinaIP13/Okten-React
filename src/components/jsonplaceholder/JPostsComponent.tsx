import {useEffect, useState} from "react";
import type {JPost} from "../../models/JPost.ts";
import {jPostService} from "../../services/api.service.ts";
import {JPostComp} from "./JPostComp.tsx";

export const JPostsComponent = () => {

    const [posts, setPosts] = useState<JPost[]>([]);

    useEffect(() => {
        jPostService.getPosts().then(allPosts => setPosts(allPosts));
    }, []);

    return (
        <>
            {
                posts.map((post) => <JPostComp key={post.id} post={post} />)
            }
        </>
    );
};