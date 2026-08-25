from django.urls import path
from .views import DonationCreateView, DonationListView

urlpatterns = [
    path("create/", DonationCreateView.as_view(), name="donation-create"),
    path("", DonationListView.as_view(), name="donation-list"),
]