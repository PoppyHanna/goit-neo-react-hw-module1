import userData from "./components/userData.json";
import Profile from "./components/profile/Profile";
import friends from "./components/friends.json"
import FriendList from "./components/friend/FriendList"
import './App.css'

function App() {


  return (
    <>
      <Profile
        name={userData.username}
        tag={userData.tag}
        location={userData.location}
        image={userData.avatar}
        stats={userData.stats}
      />

      {friends.map((friends) => (
        <FriendList friends={friends} />
     ))}
    </>
  )
}

export default App
