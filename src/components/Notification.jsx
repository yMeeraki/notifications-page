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
              {notification.target && (
                <span className={`target ${notification.type === "group" && "target-group" }`}>
                  {notification.target}
                </span>
              )}
              {notification.unread && <span className="unread-dot"></span>}
            </p>
          </div>

          <span className="timestamp">{notification.time}</span>

          {notification.type === "message" && (
            <div className="message-box">
              <p>{notification.message}</p>
            </div>
          )}
        </div>
      </div>
    </li>
  );
}
