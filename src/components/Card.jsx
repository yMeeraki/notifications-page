import { useState } from "react";
import { notifications } from "./../data/notifications.js";
import Header from "./Header";
import Notification from "./Notification.jsx";

export default function Card() {
  const [notificationList, setnotificationList] = useState(notifications);

  const unreadCount = notificationList.filter(
    (notification) => notification.unread,
  ).length;
  return (
    <main>
      <Header unread={unreadCount} />
      <section>
        <ul className="notification-list">
          {notificationList.map((notification) => (
            <Notification key={notification.id} notification={notification} />
          ))}
        </ul>
      </section>
    </main>
  );
}
