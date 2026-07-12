from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    ROLE_CHOICES = (
        ("ADMIN", "Admin"),
        ("CREATOR", "Creator"),
        ("DONOR", "Donor"),
    )

    role = models.CharField(
        max_length=20,
        choices=ROLE_CHOICES,
        default="DONOR"
    )

    phone = models.CharField(max_length=15, blank=True)
    profile_image = models.ImageField(
        upload_to="profiles/",
        blank=True,
        null=True
    )

    bio = models.TextField(blank=True)

    location = models.CharField(
        max_length=150,
        blank=True
    )

    is_verified = models.BooleanField(default=False)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.username
