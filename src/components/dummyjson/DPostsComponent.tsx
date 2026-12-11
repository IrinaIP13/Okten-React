import {useEffect, useState} from "react";
import type {Post} from "../../models/DPosts.ts";
import {dPostsService} from "../../services/api.service.ts";
import {DPostComp} from "./DPostComp.tsx";

export const DPostsComponent = () => {

    const [posts, setPosts] = useState<Post[]>([]);

    useEffect(() => {
        dPostsService.getPosts().then(allPosts => setPosts(allPosts));
    }, []);

    return (
        <>
            {
                posts.map((post) => <DPostComp key={post.id} post={post} />)
            }
        </>
    );
};