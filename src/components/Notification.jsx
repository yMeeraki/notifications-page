export default function Notification({ notification, onMarkAsRead }) {
  return (
    <li
      className={`list ${notification.unread ? "unread" : ""}`}
      onClick={() => onMarkAsRead(notification.id)}
    >
      <div className="notification">
        <div className="image-box">
          <img src={notification.avatar} alt={notification.user} />
        </div>
        <div className="notification-content">
          <div>
            <div>
              <p>
                <strong>{notification.user}</strong> {notification.action}{" "}
                {notification.target && (
                  <span
                    className={`target ${notification.type === "group" && "target-group"}`}
                  >
                    {notification.target}
                  </span>
                )}
                {notification.unread && <span className="unread-dot"></span>}
              </p>
            </div>

            <span className="timestamp">{notification.time}</span>
          </div>

          {notification.type === "message" && (
            <div className="message-box">
              <p>{notification.message}</p>
            </div>
          )}
        </div>
      </div>
      {notification.type === "picture" && (
        <div className="image-box">
          <img className="picture" src={notification.picture} />
        </div>
      )}
    </li>
  );
}
