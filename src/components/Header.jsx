export default function Header({ unread, onMarkAllAsRead }) {
  return (
    <header>
      <h1>
        Notifications <span className="unread-count-badge">{unread}</span>
      </h1>
      <button onClick={onMarkAllAsRead}>Mark all as read</button>
    </header>
  );
}
