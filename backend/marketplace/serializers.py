from rest_framework import serializers
from .models import Session
from users.models import User


class SessionSerializer(serializers.ModelSerializer):
    creator = serializers.StringRelatedField(read_only=True)

    class Meta:
        model = Session
        fields = '__all__'