import { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

function CreateCampaign() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("OTHER");
  const [goalAmount, setGoalAmount] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !description || !goalAmount) {
      alert("Please fill all required fields.");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("title", title);
      formData.append("description", description);
      formData.append("category", category);
      formData.append("goal_amount", goalAmount);

      if (image) {
        formData.append("image", image);
      }

      await API.post("campaigns/create/", formData);

      alert("Campaign created successfully! 🎉");

      navigate("/creator-dashboard");
    } catch (error) {
  console.log("CAMPAIGN ERROR:", error.response?.data || error);

  alert(
    JSON.stringify(
      error.response?.data || "Unknown error"
    )
  );
}
     finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="container mt-5"
      style={{ maxWidth: "650px" }}
    >

      <div className="card shadow">

        <div className="card-body">

          <h2 className="text-center mb-4">
            Create Campaign
          </h2>

          <form onSubmit={handleSubmit}>

            <div className="mb-3">
              <label className="form-label">
                Campaign Title
              </label>

              <input
                type="text"
                className="form-control"
                value={title}
                onChange={(e) =>
                  setTitle(e.target.value)
                }
                placeholder="Enter campaign title"
              />
            </div>

            <div className="mb-3">
              <label className="form-label">
                Description
              </label>

              <textarea
                className="form-control"
                rows="4"
                value={description}
                onChange={(e) =>
                  setDescription(e.target.value)
                }
                placeholder="Describe your campaign"
              />
            </div>

            <div className="mb-3">
              <label className="form-label">
                Category
              </label>

              <select
                className="form-select"
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value)
                }
              >
                <option value="OTHER">Other</option>
                <option value="EDUCATION">
                  Education
                </option>
                <option value="MEDICAL">
                  Medical
                </option>
                <option value="FOOD">
                  Food
                </option>
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label">
                Goal Amount
              </label>

              <input
                type="number"
                className="form-control"
                value={goalAmount}
                onChange={(e) =>
                  setGoalAmount(e.target.value)
                }
                placeholder="Enter goal amount"
                min="1"
              />
            </div>

            <div className="mb-4">
              <label className="form-label">
                Campaign Image
              </label>

              <input
                type="file"
                className="form-control"
                accept="image/*"
                onChange={(e) =>
                  setImage(e.target.files[0])
                }
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100"
              disabled={loading}
            >
              {loading
                ? "Creating..."
                : "Create Campaign"}
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}

export default CreateCampaign;