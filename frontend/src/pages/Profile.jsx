import { useEffect, useState } from "react";
import API from "../api/axios";

function Profile() {
  const [profile, setProfile] = useState(null);

  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [bio, setBio] = useState("");
  const [location, setLocation] = useState("");
  const [profileImage, setProfileImage] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const response = await API.get("users/profile/");

      const data = response.data;

      setProfile(data);
      setEmail(data.email || "");
      setPhone(data.phone || "");
      setBio(data.bio || "");
      setLocation(data.location || "");
    } catch (error) {
      console.log(error.response?.data || error);
      alert("Unable to load profile.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      const formData = new FormData();

      formData.append("email", email);
      formData.append("phone", phone);
      formData.append("bio", bio);
      formData.append("location", location);

      if (profileImage) {
        formData.append("profile_image", profileImage);
      }

      const response = await API.put(
        "users/profile/",
        formData
      );

      setProfile(response.data);
      setProfileImage(null);

      alert("Profile updated successfully!");

      await loadProfile();

    } catch (error) {
      console.log(error.response?.data || error);
      alert("Profile update failed.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <h3 className="text-center mt-5">
        Loading Profile...
      </h3>
    );
  }

  if (!profile) {
    return (
      <h3 className="text-center mt-5">
        Profile not available.
      </h3>
    );
  }

  return (
    <div className="container mt-5 mb-5">

      <div
        className="card shadow mx-auto"
        style={{ maxWidth: "600px" }}
      >

        <div className="card-body">

          <h2 className="text-center mb-4">
            My Profile
          </h2>

          <div className="text-center mb-4">

            {profile.profile_image ? (
              <img
                src={profile.profile_image}
                alt="Profile"
                className="rounded-circle"
                style={{
                  width: "120px",
                  height: "120px",
                  objectFit: "cover"
                }}
              />
            ) : (
              <div
                className="rounded-circle bg-secondary text-white d-flex align-items-center justify-content-center mx-auto"
                style={{
                  width: "120px",
                  height: "120px",
                  fontSize: "40px"
                }}
              >
                {profile.username
                  ? profile.username
                      .charAt(0)
                      .toUpperCase()
                  : "U"}
              </div>
            )}

          </div>

          <div className="mb-3">
            <strong>Username:</strong>{" "}
            {profile.username}
          </div>

          <div className="mb-3">
            <strong>Role:</strong>{" "}
            {profile.role}
          </div>

          <div className="mb-3">
            <strong>Verified:</strong>{" "}
            {profile.is_verified ? "Yes" : "No"}
          </div>

          <form onSubmit={handleSubmit}>

            <div className="mb-3">

              <label className="form-label">
                Email
              </label>

              <input
                type="email"
                className="form-control"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
              />

            </div>

            <div className="mb-3">

              <label className="form-label">
                Phone
              </label>

              <input
                type="text"
                className="form-control"
                value={phone}
                onChange={(e) =>
                  setPhone(e.target.value)
                }
              />

            </div>

            <div className="mb-3">

              <label className="form-label">
                Bio
              </label>

              <textarea
                className="form-control"
                rows="3"
                value={bio}
                onChange={(e) =>
                  setBio(e.target.value)
                }
              />

            </div>

            <div className="mb-3">

              <label className="form-label">
                Location
              </label>

              <input
                type="text"
                className="form-control"
                value={location}
                onChange={(e) =>
                  setLocation(e.target.value)
                }
              />

            </div>

            <div className="mb-4">

              <label className="form-label">
                Profile Image
              </label>

              <input
                type="file"
                className="form-control"
                accept="image/*"
                onChange={(e) =>
                  setProfileImage(
                    e.target.files[0]
                  )
                }
              />

            </div>

            <button
              type="submit"
              className="btn btn-primary w-100"
              disabled={saving}
            >
              {saving
                ? "Updating..."
                : "Update Profile"}
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}

export default Profile;