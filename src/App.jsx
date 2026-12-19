import { Profile } from "./components/Task-1/Social-Profile/Social-Profile";
import { Statistics } from "./components/Task-2/Statistics/Statistics";

import userInfo from './JSON/user.json'
import data from './JSON/data.json'


function App() {
  return (
    <>
      <Profile user={userInfo}/>
      <Statistics title="Upload Statistics" statistics={data}/>
    </>
  )
}

export default App;
