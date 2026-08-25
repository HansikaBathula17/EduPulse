import { useEffect, useState } from "react";
import { getMyDonations } from "../services/donationService";

function MyDonations() {
  const [donations, setDonations] = useState([]);

  useEffect(() => {
    loadDonations();
  }, []);

  const loadDonations = async () => {
    try {
      const data = await getMyDonations();

      console.log(data);

      setDonations(data.results || data);
    } catch (error) {
      console.log(error);
    }
  };

  const totalDonated = donations.reduce(
    (total, donation) =>
      total + Number(donation.amount),
    0
  );

  return (
    <div className="container mt-5">

      <h2 className="text-center mb-4">
        My Donations
      </h2>

      {/* Dashboard Summary */}

      <div className="row mb-5">

        <div className="col-md-6 mb-3">
          <div className="card shadow text-center">
            <div className="card-body">
              <h5>Total Donated</h5>

              <h3 className="text-success">
                ₹{totalDonated.toFixed(2)}
              </h3>
            </div>
          </div>
        </div>

        <div className="col-md-6 mb-3">
          <div className="card shadow text-center">
            <div className="card-body">
              <h5>Total Donations</h5>

              <h3 className="text-primary">
                {donations.length}
              </h3>
            </div>
          </div>
        </div>

      </div>

      {/* Donation History */}

      <h4 className="mb-4">
        Donation History
      </h4>

      {donations.length === 0 ? (

        <p className="text-center">
          You haven't made any donations yet.
        </p>

      ) : (

        <div className="row">

          {donations.map((donation) => (

            <div
              className="col-md-6 mb-4"
              key={donation.id}
            >

              <div className="card shadow h-100">

                <div className="card-body">

                  <h5 className="card-title">
                    Donation #{donation.id}
                  </h5>

                  <p>
                    <strong>Campaign:</strong>{" "}
                    {donation.campaign}
                  </p>

                  <p>
                    <strong>Amount:</strong>{" "}
                    ₹{donation.amount}
                  </p>

                  <p>
                    <strong>Date:</strong>{" "}
                    {new Date(
                      donation.donated_at
                    ).toLocaleDateString()}
                  </p>

                </div>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default MyDonations;