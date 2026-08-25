from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
import os


class Command(BaseCommand):
    help = "Create or update the deployment admin user"

    def handle(self, *args, **options):
        User = get_user_model()

        username = os.environ.get("DJANGO_ADMIN_USERNAME", "edupulseadmin")
        password = os.environ.get("DJANGO_ADMIN_PASSWORD")

        if not password:
            self.stdout.write(
                self.style.WARNING(
                    "DJANGO_ADMIN_PASSWORD is not set. Admin user was not created."
                )
            )
            return

        user, created = User.objects.get_or_create(
            username=username,
            defaults={
                "email": os.environ.get(
                    "DJANGO_ADMIN_EMAIL",
                    "admin@edupulse.com"
                ),
                "role": "ADMIN",
                "is_staff": True,
                "is_superuser": True,
                "is_verified": True,
            },
        )

        user.role = "ADMIN"
        user.is_staff = True
        user.is_superuser = True
        user.is_verified = True
        user.set_password(password)
        user.save()

        if created:
            self.stdout.write(
                self.style.SUCCESS(
                    f"Deployment admin '{username}' created successfully."
                )
            )
        else:
            self.stdout.write(
                self.style.SUCCESS(
                    f"Deployment admin '{username}' updated successfully."
                )
            )