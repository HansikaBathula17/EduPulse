from rest_framework import generics, permissions
from .models import Donation
from .serializers import DonationSerializer
from notifications.models import Notification


class DonationCreateView(generics.CreateAPIView):
    serializer_class = DonationSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(donor=self.request.user)

        donation = serializer.instance

        Notification.objects.create(
            user=donation.campaign.creator,
            message=f"{self.request.user.username} donated ₹{donation.amount} to your campaign '{donation.campaign.title}'."
        )

        campaign = donation.campaign
        campaign.current_amount += donation.amount
        campaign.save()


class DonationListView(generics.ListAPIView):
    serializer_class = DonationSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Donation.objects.filter(donor=self.request.user)