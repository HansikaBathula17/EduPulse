from rest_framework import serializers
from .models import Campaign


class CampaignSerializer(serializers.ModelSerializer):

    total_donations = serializers.SerializerMethodField()
    donation_count = serializers.SerializerMethodField()
    remaining_amount = serializers.SerializerMethodField()
    progress_percentage = serializers.SerializerMethodField()

    class Meta:
        model = Campaign
        fields = [
            "id",
            "title",
            "description",
            "category",
            "image",
            "goal_amount",
            "current_amount",
            "total_donations",
            "donation_count",
            "remaining_amount",
            "progress_percentage",
            "creator",
            "is_active",
            "created_at",
        ]

        read_only_fields = [
            "id",
            "creator",
            "current_amount",
            "total_donations",
            "donation_count",
            "remaining_amount",
            "progress_percentage",
            "created_at",
        ]

    def get_total_donations(self, obj):
        return float(obj.current_amount)

    def get_donation_count(self, obj):
        return obj.donations.count()

    def get_remaining_amount(self, obj):
        return float(obj.goal_amount - obj.current_amount)

    def get_progress_percentage(self, obj):
        if obj.goal_amount == 0:
            return 0.0

        percentage = (obj.current_amount / obj.goal_amount) * 100
        return round(float(percentage), 2)