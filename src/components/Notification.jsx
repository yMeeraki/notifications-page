export default function Notification({ notification }) {
  return (
    <div>
      <div className="image-box">
        <img src={notification.avatar} alt={notification.user} />
      </div>
      <p>
        <span>user</span>
      </p>
    </div>
  );
}
