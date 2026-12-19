import { Profile } from "./components/Task-1/Social-Profile/Social-Profile";
import userInfo from './user.json'

function App() {
  return (
    <>
      <Profile user={userInfo}/>
    </>
  )
}

export default App;
