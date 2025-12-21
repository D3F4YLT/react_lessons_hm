import { useState } from "react";
import styles from "./Profile.module.css";

function Profile({ full_name, username, email, address, cart }) {
  const [avatar] = useState(
    `https://i.pravatar.cc/150?u=${Math.random().toString(36).substring(2)}`
  );

  return (
    <div className={styles.profile}>
      <img src={avatar} alt={full_name} className={styles.avatar} />
      <h2 className={styles.fullName}>{full_name}</h2>
      <p className={styles.username}>@{username}</p>
      <p className={styles.email}>Email: {email}</p>
      <p className={styles.address}>
        Адрес: {address.street}, {address.city}, {address.zip}
      </p>
      <h3>Корзина</h3>
      {cart.length === 0 ? (
        <p>Корзина пуста</p>
      ) : (
        <ul>
          {cart.map((item) => (
            <li key={item.id}>
              {item.title} — ${item.price} × {item.quantity}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Profile;
