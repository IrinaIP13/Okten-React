export function renderFields(object: object) {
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