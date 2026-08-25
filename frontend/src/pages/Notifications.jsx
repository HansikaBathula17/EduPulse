import { useEffect, useState } from "react";
import {
  getNotifications,
  markNotificationRead
} from "../services/notificationService.js";

function Notifications() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    try {
      const data = await getNotifications();
      setNotifications(data.results || data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleRead = async (id) => {
    try {
      await markNotificationRead(id);
      await loadNotifications();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container mt-5">

      <h2 className="text-center mb-4">
        🔔 Notifications
      </h2>

      {notifications.length === 0 ? (
        <div className="alert alert-info text-center">
          No notifications yet.
        </div>
      ) : (
        notifications.map((notification) => (

          <div
            key={notification.id}
            className={`card mb-3 shadow-sm ${
              notification.is_read
                ? ""
                : "border-primary"
            }`}
          >

            <div className="card-body">

              <p className="mb-2">
                {notification.message}
              </p>

              <small className="text-muted">
                {new Date(
                  notification.created_at
                ).toLocaleDateString()}
              </small>

              {!notification.is_read && (
                <button
                  className="btn btn-sm btn-primary float-end"
                  onClick={() =>
                    handleRead(notification.id)
                  }
                >
                  Mark as Read
                </button>
              )}

            </div>

          </div>

        ))
      )}

    </div>
  );
}

export default Notifications;