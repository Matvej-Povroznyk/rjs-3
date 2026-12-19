import { Profile } from "./components/Task-1/Social-Profile/Social-Profile";
import { Statistics } from "./components/Task-2/Statistics/Statistics";
import { FriendList } from "./components/Task-3/Friend-List/Friend-List";
import { TransactionHistory } from "./components/Task-4/Transaction-History/Transaction-History";

import user from './JSON/user.json'
import data from './JSON/data.json'
import friends from './JSON/friends.json'
import transactions from './JSON/transactions.json'


function App() {
  return (
    <>
      <Profile user={user}/>
      <Statistics title="Upload Statistics" statistics={data}/>
      <FriendList friends={friends}/>
      <TransactionHistory items={transactions}/>
    </>
  )
}

export default App;
