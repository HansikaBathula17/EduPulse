from rest_framework import serializers


class DashboardSerializer(serializers.Serializer):
    total_users = serializers.IntegerField()
    total_campaigns = serializers.IntegerField()
    total_donations = serializers.IntegerField()
    total_amount_raised = serializers.DecimalField(
        max_digits=12,
        decimal_places=2
    )