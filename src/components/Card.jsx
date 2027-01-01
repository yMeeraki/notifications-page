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
        {notificationList.map((notification) => (
          <Notification key={notification.id} notification={notification} />
        ))}
      </section>
    </main>
  );
}
