from rest_framework import generics, permissions
from .models import Comment
from .serializers import CommentSerializer
from .permissions import IsCommentOwner
from notifications.models import Notification


class CommentCreateView(generics.CreateAPIView):
    serializer_class = CommentSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(
            user=self.request.user,
            campaign_id=self.kwargs["campaign_id"]
        )

        comment = serializer.instance

        Notification.objects.create(
            user=comment.campaign.creator,
            message=f"{self.request.user.username} commented on your campaign '{comment.campaign.title}'."
        )


class CommentListView(generics.ListAPIView):
    serializer_class = CommentSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        campaign_id = self.kwargs["campaign_id"]
        return Comment.objects.filter(
            campaign_id=campaign_id
        ).order_by("-created_at")


class CommentDeleteView(generics.DestroyAPIView):
    queryset = Comment.objects.all()
    serializer_class = CommentSerializer
    permission_classes = [IsCommentOwner]