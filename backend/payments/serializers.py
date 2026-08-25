from rest_framework import serializers
from .models import Payment


class PaymentSerializer(serializers.ModelSerializer):

    class Meta:
        model = Payment
        fields = "__all__"

        read_only_fields = [
            "id",
            "user",
            "amount",
            "transaction_id",
            "status",
            "paid_at",
        ]