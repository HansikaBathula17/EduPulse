from django.urls import path
from .views import (
    CampaignCreateView,
    CampaignListView,
    MyCampaignListView,
    CampaignDetailView,
)

urlpatterns = [
    path(
        "",
        CampaignListView.as_view(),
        name="campaign-list",
    ),

    path(
        "create/",
        CampaignCreateView.as_view(),
        name="create-campaign",
    ),

    path(
        "my/",
        MyCampaignListView.as_view(),
        name="my-campaigns",
    ),

    path(
        "<int:pk>/",
        CampaignDetailView.as_view(),
        name="campaign-detail",
    ),
]