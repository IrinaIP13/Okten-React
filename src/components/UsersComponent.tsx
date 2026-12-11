import {Link} from "react-router";

export const UsersComponent = () => {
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