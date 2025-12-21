import React from "react";
import styles from "./Profile.module.css";

function Profile({ full_name, username, email, address, cart }) {
  const avatarUrl = `https://i.pravatar.cc/150?u=${username}`;

  return (
    <div className={styles.profile}>
      <img src={avatarUrl} alt={full_name} className={styles.avatar} />
      <h2 className={styles.name}>{full_name}</h2>
      <p className={styles.username}>@{username}</p>
      <p className={styles.email}>Email: {email}</p>
      <div className={styles.address}>
        <p>Адрес:</p>
        <p>{address.street}</p>
        <p>{address.city}, {address.zip}</p>
      </div>
      <div className={styles.cart}>
        <p>Корзина:</p>
        {cart.length === 0 && <p>Пусто</p>}
        {cart.map(item => (
          <div key={item.id} className={styles.cartItem}>
            <span>{item.title}</span> - <span>${item.price}</span> x <span>{item.quantity}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Profile;
