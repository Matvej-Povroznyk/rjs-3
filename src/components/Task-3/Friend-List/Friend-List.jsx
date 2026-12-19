import { FriendListItem } from "../Friend-List-Item/Friend-List-Item"

export const FriendList = ({friends}) => {
    return <ul>
        {friends.map(({avatar, name, isOnline, id}) => {
            return <FriendListItem avatar={avatar} name={name} isOnline={isOnline} id={id}/>
        })}
    </ul>
}
