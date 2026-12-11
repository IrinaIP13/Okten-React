import {Link, Outlet} from "react-router";

export const CommentsPage = () => {
    return (
        <>
            <p>
                <Link to="jsonplaceholder">jsonplaceholder</Link>
            </p>
            <p>
                <Link to="dummyjson">dummyjson</Link>
            </p>
            <hr />
            <Outlet />
        </>
    );
};