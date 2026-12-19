export const StatList = ({statistics}) => {
    return <ul>
        {statistics.map(item => {
            return <li key={item.id}>
                <span>{item.label}</span>
                <span>{item.percentage}</span>
            </li>
        })}
    </ul>
}
