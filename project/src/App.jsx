import { useState, useEffect, useMemo } from "react";
import { fetchProducts } from "./data/products";

import Tabs from "./components/Tabs/Tabs";
import Modal from "./components/Modal/Modal";
import LikeButton from "./components/LikeButton/LikeButton";
import Search from "./components/Search/Search";
import ProductCard from "./components/ProductCard/ProductCard";
import Profile from "./components/Profile/Profile";

import styles from "./App.module.css";

function App() {
  const [tab, setTab] = useState("feed");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(12);

  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  const [posts, setPosts] = useState([
    { id: 1, text: "Первая задача", liked: false, saved: false },
    { id: 2, text: "Вторая задача", liked: true, saved: true },
  ]);
  const [postFilter, setPostFilter] = useState("all");

  const [profile, setProfile] = useState({
    full_name: "Акарыс А.",
    username: "AKA41",
    email: "AKA41@gmail.com",
    address: { street: "ул. Пушкина, д. 10", city: "Алматы", zip: "050000" },
    cart: [
      { id: 1, title: "Macbook", price: 1999, quantity: 1 },
      { id: 2, title: "Iphone", price: 899, quantity: 2 },
    ],
  });
  const [saved, setSaved] = useState(true);

  useEffect(() => {
    const savedProfile = localStorage.getItem("profile");
    if (savedProfile) setProfile(JSON.parse(savedProfile));
  }, []);

  useEffect(() => {
    setSaved(false);
    const timeout = setTimeout(() => {
      localStorage.setItem("profile", JSON.stringify(profile));
      setSaved(true);
    }, 500);
    return () => clearTimeout(timeout);
  }, [profile]);

  useEffect(() => {
    document.title = `Профиль: ${profile.full_name}`;
  }, [profile.full_name]);

  useEffect(() => {
    if (tab !== "profile") return;
    const id = setInterval(() => {
      console.log("Автосохранение профиля");
    }, 5000);
    return () => clearInterval(id);
  }, [tab]);

  function editPost(id, newText) {
    setPosts(posts.map(p => p.id === id ? { ...p, text: newText } : p));
  }

  function toggleLikePost(id) {
    setPosts(posts.map(p => p.id === id ? { ...p, liked: !p.liked } : p));
  }

  function toggleSaved(id) {
    setPosts(posts.map(p => p.id === id ? { ...p, saved: !p.saved } : p));
  }

  function openModal() { setIsModalOpen(true); }
  function closeModal() { setIsModalOpen(false); }

  function toggleLikeSafe() {
    setIsLiked(prev => {
      setLikesCount(count => (prev ? count - 1 : count + 1));
      return !prev;
    });
  }

  const visibleProducts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return products.filter((p) => {
      const matchesSearch = p.title.toLowerCase().includes(normalized);
      const matchesFilter = filter === "all" || (filter === "inStock" && p.inStock);
      return matchesSearch && matchesFilter;
    });
  }, [products, query, filter]);

  const visiblePosts = posts.filter(p => {
    if (postFilter === "all") return true;
    if (postFilter === "liked") return p.liked;
    if (postFilter === "saved") return p.saved;
    return true;
  });

  return (
    <div className={styles.app}>
      <Tabs value={tab} onChange={setTab} />

      {tab === "feed" && (
        <section className={styles.section}>
          <h1 className={styles.title}>Лента</h1>
          <LikeButton isLiked={isLiked} likesCount={likesCount} onToggle={toggleLikeSafe} />
        </section>
      )}

      {tab === "shop" && (
        <section className={styles.section}>
          <h1 className={styles.title}>Магазин</h1>
          <Search value={query} onChange={setQuery} />
          <div className={styles.filters}>
            <button onClick={() => setFilter("all")}>Все</button>
            <button onClick={() => setFilter("inStock")}>В наличии</button>
          </div>
          {loading && <p>Загрузка...</p>}
          <div className={styles.products}>
            {visibleProducts.map(product => (
              <ProductCard
                key={product.id}
                title={product.title}
                price={product.price}
                image={product.image}
                inStock={product.inStock}
              />
            ))}
          </div>
        </section>
      )}

      {tab === "profile" && (
        <section className={styles.section}>
          <h1 className={styles.title}>Профиль</h1>
          <Profile
            full_name={profile.full_name}
            username={profile.username}
            email={profile.email}
            address={profile.address}
            cart={profile.cart}
          />
          <div style={{ marginTop: "8px" }}>
            {saved ? "Профиль сохранён" : "Сохранение..."}
          </div>
        </section>
      )}

      <section className={styles.section}>
        <h1 className={styles.title}>Задачи / Посты</h1>
        <div style={{ marginBottom: "16px" }}>
          <button onClick={() => setPostFilter("all")}>Все</button>
          <button onClick={() => setPostFilter("liked")}>Лайкнутые</button>
          <button onClick={() => setPostFilter("saved")}>Сохранённые</button>
        </div>
        {visiblePosts.map(post => (
          <div key={post.id} style={{ border: "1px solid #ccc", padding: "8px", marginBottom: "8px" }}>
            <p><b>Текст:</b> {post.text}</p>
            <button onClick={() => toggleLikePost(post.id)}>{post.liked ? "❤️" : "🤍"} Лайк</button>
            <button onClick={() => toggleSaved(post.id)} style={{ marginLeft: "8px" }}>
              {post.saved ? "Сохранено" : "Сохранить"}
            </button>
            <button
              onClick={() => {
                const newText = prompt("Новый текст:", post.text);
                if (newText) editPost(post.id, newText);
              }}
              style={{ marginLeft: "8px" }}
            >
              Редактировать
            </button>
          </div>
        ))}
      </section>

      {isModalOpen && (
        <Modal title="Покупка товара" onClose={closeModal}>
          <p>Спасибо за покупку!</p>
          <button onClick={closeModal}>Закрыть</button>
        </Modal>
      )}
    </div>
  );
}

export default App;
