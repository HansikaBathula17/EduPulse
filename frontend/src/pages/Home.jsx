import { useEffect, useState } from "react";
import { getCampaigns } from "../services/campaignService";
import { Link } from "react-router-dom";

function Home() {
  const [campaigns, setCampaigns] = useState([]);

  useEffect(() => {
    loadCampaigns();
  }, []);

  const loadCampaigns = async () => {
    try {
      const data = await getCampaigns();
      console.log(data);
      setCampaigns(data.results || data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container mt-4">

      <h2 className="text-center mb-4">
        EduPulse Campaigns
      </h2>

      <div className="row">

        {campaigns.map((campaign) => (

          <div className="col-md-4 mb-4" key={campaign.id}>

            <div className="card shadow h-100">
              
              <img
  src="http://127.0.0.1:8000/media/campaign_images/book.jpg"
  className="card-img-top"
  alt="Book"
  style={{
    height: "220px",
    objectFit: "cover"
  }}
/>

              

              <div className="card-body">

                <h5>{campaign.title}</h5>

                <p>{campaign.description}</p>

                <p>
                  <strong>Goal:</strong>
                  {" "}
                  ₹{campaign.goal_amount}
                </p>

                <p>
                  <strong>Raised:</strong>
                  {" "}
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

                <Link
  to={`/campaign/${campaign.id}`}
  className="btn btn-primary w-100"
>
  Donate Now
</Link>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Home;