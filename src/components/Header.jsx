export default function Header({ unread }) {
  return (
    <header>
      <h1>Notifications <span className="unread-count-badge">{unread}</span></h1>
      <button>Mark all as read</button>
    </header>
  );
}
