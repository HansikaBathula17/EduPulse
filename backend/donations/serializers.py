from rest_framework import serializers
from .models import Donation


class DonationSerializer(serializers.ModelSerializer):

    class Meta:
        model = Donation
        fields = "__all__"
        read_only_fields = ["donor", "donated_at"]

    def validate_amount(self, value):
        if value <= 0:
            raise serializers.ValidationError(
                "Donation amount must be greater than zero."
            )

        return value

    def validate_campaign(self, value):
        if not value.is_active:
            raise serializers.ValidationError(
                "This campaign is no longer active."
            )

        return value

    def validate(self, data):
        campaign = data["campaign"]
        amount = data["amount"]

        if campaign.current_amount + amount > campaign.goal_amount:
            raise serializers.ValidationError(
                "Donation amount exceeds the remaining campaign goal."
            )

        return data