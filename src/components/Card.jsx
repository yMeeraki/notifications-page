import { useState } from "react";
import { notifications } from "./../data/notifications.js";
import Header from "./Header";
import Notification from "./Notification.jsx";

export default function Card() {
  const [notificationList, setnotificationList] = useState(notifications);

  const unreadCount = notificationList.filter(
    (notification) => notification.unread,
  ).length;

  function handleMarkAsRead(id) {
    setnotificationList((prevList) =>
      prevList.map((item) =>
        item.id === id ? { ...item, unread: false } : item,
      ),
    );
  }

  function handleMarkAllAsRead() {
    setnotificationList((prevList) =>
      prevList.map((item) => ({ ...item, unread: false })),
    );
  }

  return (
    <main>
      <Header unread={unreadCount} onMarkAllAsRead={handleMarkAllAsRead} />
      <section>
        <ul className="notification-list">
          {notificationList.map((notification) => (
            <Notification
              key={notification.id}
              notification={notification}
              onMarkAsRead={handleMarkAsRead}
            />
          ))}
        </ul>
      </section>
    </main>
  );
}
