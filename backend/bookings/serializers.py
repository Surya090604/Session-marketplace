from rest_framework import serializers
from .models import Booking

class BookingSerializer(serializers.ModelSerializer):
    user = serializers.ReadOnlyField(source="user.email")
    session_title = serializers.CharField(source="session.title", read_only=True)

    class Meta:
        model = Booking
        fields = "__all__"