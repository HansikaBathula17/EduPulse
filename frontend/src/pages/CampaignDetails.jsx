import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { getCampaignById } from "../services/campaignService";
import { createDonation } from "../services/donationService";

import {
  getComments,
  createComment,
  deleteComment
} from "../services/commentService";

function CampaignDetails() {
  const { id } = useParams();

  const [campaign, setCampaign] = useState(null);

  const [amount, setAmount] = useState("");
  const [donating, setDonating] = useState(false);

  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState("");

  useEffect(() => {
    loadCampaign();
    loadComments();
  }, []);

  const loadCampaign = async () => {
    try {
      const data = await getCampaignById(id);
      setCampaign(data);
    } catch (error) {
      console.log(error);
    }
  };

  const loadComments = async () => {
    try {
      const data = await getComments(id);
      setComments(data.results || data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleDonate = async (e) => {
    e.preventDefault();

    if (!amount || Number(amount) <= 0) {
      alert("Please enter a valid donation amount.");
      return;
    }

    try {
      setDonating(true);

      await createDonation(id, amount);

      alert("Donation successful! ❤️");

      setAmount("");

      await loadCampaign();

    } catch (error) {
      console.log(error.response?.data || error);

      if (error.response?.status === 401) {
        alert("Please login before donating.");
      } else {
        alert("Donation failed. Please try again.");
      }
    } finally {
      setDonating(false);
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();

    if (!commentText.trim()) {
      alert("Please enter a comment.");
      return;
    }

    try {
      await createComment(id, commentText);

      setCommentText("");

      await loadComments();

      alert("Comment added successfully!");

    } catch (error) {
      console.log(error.response?.data || error);

      if (error.response?.status === 401) {
        alert("Please login before commenting.");
      } else {
        alert("Failed to add comment.");
      }
    }
  };

  if (!campaign) {
    return (
      <h3 className="text-center mt-5">
        Loading...
      </h3>
    );
  }

  return (
    <div className="container mt-5">

      <div className="card shadow">

        <img
          src={campaign.image}
          alt={campaign.title}
          className="card-img-top"
          style={{
            height: "400px",
            objectFit: "cover"
          }}
        />

        <div className="card-body">

          <h2>{campaign.title}</h2>

          <p>{campaign.description}</p>

          <p>
            <strong>Goal:</strong>{" "}
            ₹{campaign.goal_amount}
          </p>

          <p>
            <strong>Raised:</strong>{" "}
            ₹{campaign.current_amount}
          </p>

          <div className="progress mb-4">

            <div
              className="progress-bar bg-success"
              style={{
                width: `${campaign.progress_percentage}%`
              }}
            >
              {campaign.progress_percentage}%
            </div>

          </div>

          {/* Donation */}

          <form onSubmit={handleDonate}>

            <div className="mb-3">

              <label className="form-label">
                Donation Amount
              </label>

              <input
                type="number"
                className="form-control"
                placeholder="Enter amount"
                value={amount}
                onChange={(e) =>
                  setAmount(e.target.value)
                }
                min="1"
              />

            </div>

            <button
              type="submit"
              className="btn btn-success w-100"
              disabled={donating}
            >
              {donating
                ? "Processing..."
                : "Donate Now"}
            </button>

          </form>

          <hr className="my-5" />

          {/* Comments */}

          <h3 className="mb-4">
            Comments
          </h3>

          <form
            onSubmit={handleComment}
            className="mb-4"
          >

            <div className="mb-3">

              <textarea
                className="form-control"
                rows="3"
                placeholder="Write a comment..."
                value={commentText}
                onChange={(e) =>
                  setCommentText(e.target.value)
                }
              />

            </div>

            <button
              type="submit"
              className="btn btn-primary"
            >
              Add Comment
            </button>

          </form>

          {comments.length === 0 ? (
            <p>
              No comments yet.
            </p>
          ) : (
            comments.map((comment) => (

              <div
                className="card mb-3"
                key={comment.id}
              >

                <div className="card-body">

                  <h6>
                    {comment.username}
                  </h6>

                  <p className="mb-1">
                    {comment.content}
                  </p>

                  <small className="text-muted">
                    {new Date(
                      comment.created_at
                    ).toLocaleDateString()}
                  </small>

                </div>

              </div>

            ))
          )}

        </div>

      </div>

    </div>
  );
}

export default CampaignDetails;