import API from "../api/axios";

export const getComments = async (campaignId) => {
  const response = await API.get(`comments/${campaignId}/`);
  return response.data;
};

export const createComment = async (campaignId, content) => {
  const response = await API.post(
    `comments/${campaignId}/create/`,
    {
      content: content,
    }
  );

  return response.data;
};

export const deleteComment = async (commentId) => {
  const response = await API.delete(
    `comments/delete/${commentId}/`
  );

  return response.data;
};