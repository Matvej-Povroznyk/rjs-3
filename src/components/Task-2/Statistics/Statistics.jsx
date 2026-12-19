import { StatList } from "../Stat-List/Stat-List"

export const Statistics = ({title, statistics}) => {
    return (
        <div>
            {title && <h2>{title}</h2>}
            <StatList statistics={statistics}/>
        </div>
    )
}
