import {Link} from "react-router";

export const PostsComponent = () => {
    return (
        <>
            <p>
                <Link to="jsonplaceholder">jsonplaceholder</Link>
            </p>
            <p>
                <Link to="dummyjson">dummyjson</Link>
            </p>
        </>
    );
};