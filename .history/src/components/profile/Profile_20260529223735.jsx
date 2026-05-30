import PropTypes from 'prop-types';
import css from './Profile.module.css'

const Profile = ({name, tag, location, image, stats}) => {
    const { followers, views, likes } = stats;

    return (
      <div>
        <div>
            <img
         src="https://cdn-icons-png.flaticon.com/512/1077/1077012.png"
            alt="User avatar"
            />
            <p>Petra Marica</p>
            <p>@pmarica</p>
            <p>Salvador, Brasil</p>
        </div>

        <ul>
        <li>
        <span>Followers</span>
        <span>1000</span>
        </li>
        <li>
        <span>Views</span>
        <span>2000</span>
        </li>
        <li>
        <span>Likes</span>
        <span>3000</span>
        </li>
        </ul>
    </div>
  
    )
}

Profile.propTypes = {
    username: PropTypes.string.isRequired,
    tag: PropTypes.string.isRequired,
    location: PropTypes.string.isRequired,
    avatar: PropTypes.string.isRequired,
    stats: PropTypes.shape({
        followers: PropTypes.number.isRequired,
        views: PropTypes.number.isRequired,
        likes: PropTypes.number.isRequired
    })
}

export default Profile;