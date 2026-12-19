export const FriendListItem = ({avatar, name, isOnline}) => {
    return <li>
        <span className={`status status--${isOnline ? "online" : "offline"}`}></span>
        <img src={avatar} alt={name} />
        <p>{name}</p>
    </li>
}
