import API from "../api/axios";

export const createDonation = async (campaignId, amount) => {
  const response = await API.post("donations/create/", {
    campaign: campaignId,
    amount: amount,
  });

  return response.data;
};

export const getMyDonations = async () => {
  const response = await API.get("donations/");
  return response.data;
};