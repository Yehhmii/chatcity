import React, { useState, useEffect } from 'react';
import api from '../../api';
import './friendRequest.css';
import { io } from 'socket.io-client';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

interface FriendRequestUser {
  _id: string;
  username: string;
  email: string;
  avatar?: string;
}

const FriendRequests: React.FC = () => {
  const [requests, setRequests] = useState<FriendRequestUser[]>([]);
  const [error, setError] = useState('');

  const fetchFriendRequests = async () => {
    try {
      const response = await api.get('/friend-request/incoming');
      setRequests(response.data);
      setError('');
    } catch (err: any) {
      console.error('Error fetching friend requests:', err);
      setError(err.response?.data?.error || 'Error fetching friend requests.');
    }
  };

  const handleAccept = async (senderId: string) => {
    try {
      await api.post('/friend-request/accept', { senderId });
      setRequests((prev) => prev.filter((user) => user._id !== senderId));

      // ✅ Push Notification
      new Notification("Friend Request Accepted", {
        body: "You are now friends!"
      });

      // ✅ Toast Notification
      toast.success("Friend request accepted!");
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Error accepting friend request.');
    }
  };

  const handleReject = async (senderId: string) => {
    try {
      await api.post('/friend-request/reject', { senderId });
      setRequests((prev) => prev.filter((user) => user._id !== senderId));

      // ✅ Toast Notification
      toast.info("Friend request rejected.");
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Error rejecting friend request.');
    }
  };

  useEffect(() => {
    fetchFriendRequests();

    const socket = io("http://localhost:5000");
    socket.on('newFriendRequest', (data) => {
      // ✅ Push Notification
      new Notification("New Friend Request", {
        body: `${data.sender} sent you a friend request.`
      });

      // ✅ Toast Notification
      toast.info(`${data.sender} sent you a friend request.`);
      
      fetchFriendRequests(); // Refresh the request list
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  return (
    <div className='main-container-request'> 
      <div className="friend-requests">
        <h2>Incoming Friend Requests</h2>
        {error && <p className="error">{error}</p>}
        {requests.length === 0 && !error ? (
          <p className="no-requests">No new friend requests.</p>
        ) : (
          <ul>
            {requests.map((user) => (
              <li key={user._id}>
                <div className="request-info">
                  {user.avatar ? (
                    <img src={user.avatar} alt={user.username} />
                  ) : (
                    <div className="placeholder-avatar">
                      {user.username.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <span>{user.username}</span>
                </div>
                <div className="actions">
                  <button className="accept-btn" onClick={() => handleAccept(user._id)}>
                    Accept
                  </button>
                  <button className="reject-btn" onClick={() => handleReject(user._id)}>
                    Reject
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default FriendRequests;
