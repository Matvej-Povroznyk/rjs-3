import { SocialImg } from "../SocialImg/SocialImg"
import { Stats } from "../Stats/Stats"

export const Profile = ({user}) => {
    return <div>
        <SocialImg url={user.avatar} alt={user.username}/>
        <p>{user.username}</p>
        <p>@{user.tag}</p>
        <p>{user.location}</p>
        <Stats stats={user.stats}/>
    </div>
}
