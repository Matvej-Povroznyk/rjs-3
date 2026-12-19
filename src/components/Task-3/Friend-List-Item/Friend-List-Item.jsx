export const FriendListItem = ({avatar, name, isOnline, id}) => {
    return <li key={id}>
        <span className={`status status--${isOnline ? "online" : "offline"}`}></span>
        <img src={avatar} alt={name} />
        <p>{name}</p>
    </li>
}
