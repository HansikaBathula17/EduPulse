import { useEffect, useState } from "react";
import { getMyDonations } from "../services/donationService";

function DonorDashboard() {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDonations();
  }, []);

  const loadDonations = async () => {
    try {
      const data = await getMyDonations();

      console.log("MY DONATIONS:", data);

      setDonations(data.results || data);
    } catch (error) {
      console.log(error.response?.data || error);
    } finally {
      setLoading(false);
    }
  };

  const totalDonated = donations.reduce(
    (total, donation) =>
      total + Number(donation.amount || 0),
    0
  );

  if (loading) {
    return (
      <h3 className="text-center mt-5">
        Loading...
      </h3>
    );
  }

  return (
    <div className="container mt-5">

      <h2 className="mb-4">
        Donor Dashboard
      </h2>

      {/* Summary Cards */}

      <div className="row mb-4">

        <div className="col-md-6 mb-3">
          <div className="card shadow text-center">
            <div className="card-body">
              <h6 className="text-muted">
                Total Donations
              </h6>

              <h2>
                {donations.length}
              </h2>
            </div>
          </div>
        </div>

        <div className="col-md-6 mb-3">
          <div className="card shadow text-center">
            <div className="card-body">
              <h6 className="text-muted">
                Total Donated
              </h6>

              <h2>
                ₹{totalDonated.toFixed(2)}
              </h2>
            </div>
          </div>
        </div>

      </div>

      {/* Donation History */}

      <div className="card shadow">

        <div className="card-body">

          <h4 className="mb-4">
            My Donations
          </h4>

          {donations.length === 0 ? (

            <p className="text-muted">
              You haven't made any donations yet.
            </p>

          ) : (

            donations.map((donation) => (

              <div
                key={donation.id}
                className="border rounded p-3 mb-3"
              >

                <h5>
                  Donation #{donation.id}
                </h5>

                <p>
                  <strong>Campaign:</strong>{" "}
                  {donation.campaign}
                </p>

                <p>
                  <strong>Amount:</strong>{" "}
                  ₹{Number(donation.amount).toFixed(2)}
                </p>

                <p className="mb-0">
                  <strong>Date:</strong>{" "}
                  {donation.donated_at
                    ? new Date(
                        donation.donated_at
                      ).toLocaleDateString("en-IN")
                    : "N/A"}
                </p>

              </div>

            ))

          )}

        </div>

      </div>

    </div>
  );
}

export default DonorDashboard;