from django.db import models
from users.models import User


class Campaign(models.Model):

    CATEGORY_CHOICES = (
        ("EDUCATION", "Education"),
        ("MEDICAL", "Medical"),
        ("EMERGENCY", "Emergency"),
        ("FOOD", "Food"),
        ("OTHER", "Other"),
    )

    title = models.CharField(max_length=200)

    description = models.TextField()

    category = models.CharField(
        max_length=20,
        choices=CATEGORY_CHOICES,
        default="OTHER"
    )

    image = models.ImageField(
        upload_to="campaign_images/",
        blank=True,
        null=True
    )

    goal_amount = models.DecimalField(
        max_digits=12,
        decimal_places=2
    )

    current_amount = models.DecimalField(
        max_digits=12,
        decimal_places=2,
        default=0
    )

    creator = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="campaigns"
    )

    is_active = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title