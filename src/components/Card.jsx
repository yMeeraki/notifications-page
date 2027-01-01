import { useState } from "react";
import { notifications } from "./../data/notifications.js";
import Header from "./Header";
import Notification from "./Notification.jsx";

export default function Card() {
  const [notificationList, setnotificationList] = useState(notifications);
  return (
    <main>
      <Header />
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
