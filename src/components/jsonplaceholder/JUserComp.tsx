import type {JUser} from "../../models/JUser";
import type {FC} from "react";

type Props = {
    user: JUser
}

function renderFields(object: object) {
    return (
        <ul>
            {Object.entries(object).map(([field, value]) => (
                <li key={field}>
                    <strong>{field}</strong>
                    {value !== null && typeof value === "object"
                        ? renderFields(value)
                        : `: ${String(value)}`}
                </li>
            ))}
        </ul>
    );
}

export const JUserComp: FC<Props> = ({user}) => {
    return <div>{renderFields(user)}<hr/></div>;
};