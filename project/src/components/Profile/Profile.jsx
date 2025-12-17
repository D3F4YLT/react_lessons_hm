import styles from "./Profile.module.css";

function Profile({ avatar, full_name, username }) {
  return (
    <div className={styles.profile}>
        <img
            src={avatar}
            alt={full_name}
            className={styles.avatar}
        />
        <div className={styles.info}>
            <h2 className={styles.fullName}>{full_name}</h2>
            <p className={styles.username}>@{username}</p>
      </div>
    </div>
  );
}

export default Profile;
