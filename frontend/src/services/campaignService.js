import API from "../api/axios";

export const getCampaigns = async () => {
  const response = await API.get("campaigns/");
  return response.data;
};

export const getCampaignById = async (id) => {
  const response = await API.get(`campaigns/${id}/`);
  return response.data;
};

export const getMyCampaigns = async () => {
  const response = await API.get("campaigns/my/");
  return response.data;
};

export const updateCampaign = async (id, data) => {
  const response = await API.patch(
    `campaigns/${id}/`,
    data
  );

  return response.data;
};

export const deleteCampaign = async (id) => {
  const response = await API.delete(
    `campaigns/${id}/`
  );

  return response.data;
};