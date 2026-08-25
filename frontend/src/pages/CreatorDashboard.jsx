import { useEffect, useState } from "react";
import {
  getMyCampaigns,
  updateCampaign,
  deleteCampaign
} from "../services/campaignService";

function CreatorDashboard() {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCampaigns();
  }, []);

  const loadCampaigns = async () => {
    try {
      const data = await getMyCampaigns();
      setCampaigns(data.results || data);
    } catch (error) {
      console.log(error.response?.data || error);
    } finally {
      setLoading(false);
    }
  };

  const totalRaised = campaigns.reduce(
    (total, campaign) =>
      total + Number(campaign.current_amount || 0),
    0
  );

  const totalDonations = campaigns.reduce(
    (total, campaign) =>
      total + Number(campaign.donation_count || 0),
    0
  );
  const handleDelete = async (id) => {
  const confirmed = window.confirm(
    "Are you sure you want to delete this campaign?"
  );

  if (!confirmed) return;

  try {
    await deleteCampaign(id);

    alert("Campaign deleted successfully!");

    await loadCampaigns();
  } catch (error) {
    console.log(error.response?.data || error);

    alert("Failed to delete campaign.");
  }
};

const handleEdit = async (campaign) => {
  const title = window.prompt(
    "Enter new campaign title:",
    campaign.title
  );

  if (!title || title.trim() === "") {
    return;
  }

  const description = window.prompt(
    "Enter new description:",
    campaign.description
  );

  if (!description || description.trim() === "") {
    return;
  }

  try {
    await updateCampaign(campaign.id, {
      title: title.trim(),
      description: description.trim()
    });

    alert("Campaign updated successfully!");

    await loadCampaigns();
  } catch (error) {
    console.log(error.response?.data || error);

    alert("Failed to update campaign.");
  }
};

  if (loading) {
    return (
      <h3 className="text-center mt-5">
        Loading dashboard...
      </h3>
    );
  }

  return (
    <div className="container mt-5">

      <h2 className="mb-4">
        Creator Dashboard
      </h2>

      <div className="row mb-4">

        <div className="col-md-4 mb-3">
          <div className="card shadow text-center">
            <div className="card-body">
              <h6>Total Campaigns</h6>
              <h2>{campaigns.length}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card shadow text-center">
            <div className="card-body">
              <h6>Total Raised</h6>
              <h2>₹{totalRaised.toFixed(2)}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card shadow text-center">
            <div className="card-body">
              <h6>Total Donations</h6>
              <h2>{totalDonations}</h2>
            </div>
          </div>
        </div>

      </div>

      <h3 className="mb-3">
        My Campaigns
      </h3>

      {campaigns.length === 0 ? (
        <div className="alert alert-info">
          You haven't created any campaigns yet.
        </div>
      ) : (
        <div className="row">

          {campaigns.map((campaign) => (

            <div
              className="col-md-6 mb-4"
              key={campaign.id}
            >

              <div className="card shadow h-100">

                {campaign.image && (
                  <img
                    src={campaign.image}
                    alt={campaign.title}
                    className="card-img-top"
                    style={{
                      height: "220px",
                      objectFit: "cover"
                    }}
                  />
                )}

                <div className="card-body">

                  <h5>
                    {campaign.title}
                  </h5>

                  <p>
                    {campaign.description}
                  </p>

                  <p>
                    <strong>Goal:</strong>{" "}
                    ₹{campaign.goal_amount}
                  </p>

                  <p>
                    <strong>Raised:</strong>{" "}
                    ₹{campaign.current_amount}
                  </p>

                  <div className="progress mb-3">

                    <div
                      className="progress-bar bg-success"
                      style={{
                        width: `${campaign.progress_percentage}%`
                      }}
                    >
                      {campaign.progress_percentage}%
                    </div>

                  </div>

                  <p>
                    <strong>Donations:</strong>{" "}
                    {campaign.donation_count || 0}
                  </p>

                  <p>
                    <strong>Status:</strong>{" "}
                    {campaign.is_active
                      ? "Active"
                      : "Inactive"}
                  </p>
                  <div className="d-flex gap-2 mt-3">

  <button
    type="button"
    className="btn btn-primary"
    onClick={() => handleEdit(campaign)}
  >
    ✏️ Edit
  </button>

  <button
    type="button"
    className="btn btn-danger"
    onClick={() => handleDelete(campaign.id)}
  >
    🗑️ Delete
  </button>

</div>

                </div>

              </div>

            </div>

          ))}

        </div>
      )}

    </div>
  );
}

export default CreatorDashboard;