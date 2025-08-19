import '../AdminIndex.css';

const AdminIndex = () => {
  return (
    <div className="admin-layout">
      <header className="admin-header">Header</header>
      <div className="admin-body">
        <aside className="admin-menu">Menu</aside>
        <div className="admin-content">
          <main className="admin-main">Main</main>
          <footer className="admin-footer">Footer</footer>
        </div>
      </div>
    </div>
  );
};

export default AdminIndex;
