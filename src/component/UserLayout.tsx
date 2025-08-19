import '../UserLayout.css';

const UserLayout = () => {
  return (
    <div className="admin-layout">
      <header className="admin-header">Header</header>
      <nav className="admin-nav">Navigation</nav>
      <div className="admin-body">
        <aside className="admin-menu">Menu</aside>
        <main className="admin-main">
          <div className="cart-grid">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="cart">Cart</div>
            ))}
          </div>
        </main>
        <aside className="admin-article">Article</aside>
      </div>
    </div>
  );
};

export default UserLayout;
