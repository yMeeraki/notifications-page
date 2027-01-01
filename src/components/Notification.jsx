export default function Notification({ notification }) {
  return (
    <li>
      <div className={`notification ${notification.unread ? "unread" : ""}`}>
        <div className="image-box">
          <img src={notification.avatar} alt={notification.user} />
        </div>
        <div className="notification-content">
          <div>
            <p>
              <strong>{notification.user}</strong> {notification.action}{" "}
              {notification.target && <span>{notification.target}</span>}
              {notification.unread && <span className="unread-dot"></span>}
            </p>
          </div>

          <span>{notification.time}</span>
        </div>
      </div>
    </li>
  );
}
