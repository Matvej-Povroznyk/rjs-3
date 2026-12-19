import { Profile } from "./components/Task-1/Social-Profile/Social-Profile";
import { Statistics } from "./components/Task-2/Statistics/Statistics";
import { FriendList } from "./components/Task-3/Friend-List/Friend-List";

import userInfo from './JSON/user.json'
import data from './JSON/data.json'
import friends from './JSON/friends.json'


function App() {
  return (
    <>
      <Profile user={userInfo}/>
      <Statistics title="Upload Statistics" statistics={data}/>
      <FriendList friends={friends}/>
    </>
  )
}

export default App;
