from django.urls import path
from .views import (
    DashboardView,
    CreatorDashboardView,
    AdminDashboardView,
)

urlpatterns = [
    path("", DashboardView.as_view(), name="dashboard"),
    path("creator/", CreatorDashboardView.as_view(), name="creator-dashboard"),
    path("admin/", AdminDashboardView.as_view(), name="admin-dashboard"),
]