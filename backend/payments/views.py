from uuid import uuid4

from rest_framework import generics, permissions

from .models import Payment
from .serializers import PaymentSerializer
from donations.models import Donation


class PaymentCreateView(generics.CreateAPIView):
    serializer_class = PaymentSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        donation = Donation.objects.get(
            id=self.request.data["donation"]
        )

        serializer.save(
            user=self.request.user,
            donation=donation,
            amount=donation.amount,
            transaction_id=str(uuid4()),
            status="SUCCESS"
        )


class PaymentListView(generics.ListAPIView):
    serializer_class = PaymentSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Payment.objects.filter(
            user=self.request.user
        ).order_by("-paid_at")