from django.db.models import Sum, Count
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from users.models import User
from campaigns.models import Campaign
from donations.models import Donation


class DashboardView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):

        total_users = User.objects.count()
        total_campaigns = Campaign.objects.count()
        total_donations = Donation.objects.count()

        total_amount = Donation.objects.aggregate(
            total=Sum("amount")
        )["total"] or 0

        top_campaigns = Campaign.objects.order_by("-current_amount")[:5]

        top_campaigns_data = [
            {
                "id": campaign.id,
                "title": campaign.title,
                "current_amount": campaign.current_amount,
                "goal_amount": campaign.goal_amount,
            }
            for campaign in top_campaigns
        ]

        recent_donations = Donation.objects.select_related(
            "donor",
            "campaign"
        ).order_by("-donated_at")[:5]

        recent_donations_data = [
            {
                "donor": donation.donor.username,
                "campaign": donation.campaign.title,
                "amount": donation.amount,
                "donated_at": donation.donated_at,
            }
            for donation in recent_donations
        ]

        return Response({
            "total_users": total_users,
            "total_campaigns": total_campaigns,
            "total_donations": total_donations,
            "total_amount_raised": total_amount,

            "campaigns_by_category": list(
                Campaign.objects.values("category")
                .annotate(count=Count("id"))
            ),

            "top_campaigns": top_campaigns_data,

            "recent_donations": recent_donations_data,
        })


class CreatorDashboardView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):

        my_campaigns = Campaign.objects.filter(
            creator=request.user
        )

        total_campaigns = my_campaigns.count()

        total_amount_raised = my_campaigns.aggregate(
            total=Sum("current_amount")
        )["total"] or 0

        total_donations = Donation.objects.filter(
            campaign__creator=request.user
        ).count()

        campaign_list = [
            {
                "id": campaign.id,
                "title": campaign.title,
                "raised": campaign.current_amount,
                "goal": campaign.goal_amount,
                "progress": round(
                    (campaign.current_amount / campaign.goal_amount) * 100,
                    2
                ) if campaign.goal_amount > 0 else 0,
            }
            for campaign in my_campaigns
        ]

        return Response({
            "my_campaigns": total_campaigns,
            "total_amount_raised": total_amount_raised,
            "total_donations": total_donations,
            "campaigns": campaign_list,
        })


class AdminDashboardView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):

        total_users = User.objects.count()

        total_creators = User.objects.filter(
            role="CREATOR"
        ).count()

        total_donors = User.objects.filter(
            role="DONOR"
        ).count()

        total_campaigns = Campaign.objects.count()

        active_campaigns = Campaign.objects.filter(
            is_active=True
        ).count()

        total_donations = Donation.objects.count()

        total_amount_raised = Donation.objects.aggregate(
            total=Sum("amount")
        )["total"] or 0

        top_creators = (
            Campaign.objects.values("creator__username")
            .annotate(
                total_raised=Sum("current_amount"),
                campaigns=Count("id")
            )
            .order_by("-total_raised")[:5]
        )

        return Response({
            "total_users": total_users,
            "total_creators": total_creators,
            "total_donors": total_donors,
            "total_campaigns": total_campaigns,
            "active_campaigns": active_campaigns,
            "total_donations": total_donations,
            "total_amount_raised": total_amount_raised,
            "top_creators": top_creators,
        })