from django.db import models
from users.models import User
from donations.models import Donation


class Payment(models.Model):

    STATUS_CHOICES = (
        ("PENDING", "Pending"),
        ("SUCCESS", "Success"),
        ("FAILED", "Failed"),
    )

    donation = models.OneToOneField(
        Donation,
        on_delete=models.CASCADE,
        related_name="payment"
    )

    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="payments"
    )

    amount = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    payment_method = models.CharField(
        max_length=50,
        default="UPI"
    )

    transaction_id = models.CharField(
        max_length=100,
        unique=True
    )

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="SUCCESS"
    )

    paid_at = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):
        return self.transaction_id
