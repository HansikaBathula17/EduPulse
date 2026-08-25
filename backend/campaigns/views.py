from rest_framework import generics, permissions

from .models import Campaign
from .serializers import CampaignSerializer
from .permissions import IsCampaignOwnerOrReadOnly


class CampaignCreateView(generics.CreateAPIView):
    serializer_class = CampaignSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(creator=self.request.user)


class CampaignListView(generics.ListAPIView):
    serializer_class = CampaignSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        queryset = Campaign.objects.all()

        search = self.request.query_params.get("search")
        active = self.request.query_params.get("active")
        category = self.request.query_params.get("category")
        sort = self.request.query_params.get("sort")

        if search:
            queryset = queryset.filter(
                title__icontains=search
            ) | queryset.filter(
                description__icontains=search
            )

        if active is not None:
            queryset = queryset.filter(
                is_active=active.lower() == "true"
            )

        if category:
            queryset = queryset.filter(
                category=category.upper()
            )

        if sort == "newest":
            queryset = queryset.order_by("-created_at")

        elif sort == "oldest":
            queryset = queryset.order_by("created_at")

        elif sort == "highest_goal":
            queryset = queryset.order_by("-goal_amount")

        elif sort == "lowest_goal":
            queryset = queryset.order_by("goal_amount")

        return queryset


class MyCampaignListView(generics.ListAPIView):
    serializer_class = CampaignSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Campaign.objects.filter(
            creator=self.request.user
        ).order_by("-created_at")


class CampaignDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Campaign.objects.all()
    serializer_class = CampaignSerializer
    permission_classes = [IsCampaignOwnerOrReadOnly]

    def perform_update(self, serializer):
        serializer.save()