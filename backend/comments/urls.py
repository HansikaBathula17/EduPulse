from django.urls import path
from .views import CommentCreateView, CommentListView ,  CommentDeleteView

urlpatterns = [
    path(
        "<int:campaign_id>/create/",
        CommentCreateView.as_view(),
        name="comment-create",
    ),
    path(
        "<int:campaign_id>/",
        CommentListView.as_view(),
        name="comment-list",
    ),
    path(
        "delete/<int:pk>/",
        CommentDeleteView.as_view(),
        name="comment-delete",
    )
]