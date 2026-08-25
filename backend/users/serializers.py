from rest_framework import serializers
from .models import User


class RegisterSerializer(serializers.ModelSerializer):

    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = [
            "username",
            "email",
            "password",
            "role",
            "phone",
            "bio",
            "location",
        ]

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data["username"],
            email=validated_data.get("email", ""),
            password=validated_data["password"],
            role=validated_data.get("role", "DONOR"),
            phone=validated_data.get("phone", ""),
            bio=validated_data.get("bio", ""),
            location=validated_data.get("location", ""),
        )

        return user
    
class UserProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = [
            "id",
            "username",
            "email",
            "role",
            "phone",
            "profile_image",
            "bio",
            "location",
            "is_verified",
        ]
        read_only_fields = [
            "id",
            "username",
            "role",
            "is_verified",
        ]