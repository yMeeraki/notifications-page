export default function Notification({ notification }) {
  return (
    <li className="notification">
      <div className="image-box">
        <img src={notification.avatar} alt={notification.user} />
      </div>
      <div className="notification-content">
        <p>
          <strong>{notification.user}</strong> {notification.action}{" "}
          {notification.target && <span>{notification.target}</span>}
        </p>
        <span>{notification.time}</span>
      </div>
      {notification.unread && <span className="unread-dot"></span>}
    </li>
  );
}
