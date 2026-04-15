from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import get_user_model

User = get_user_model()

@api_view(["POST"])
@permission_classes([AllowAny])
def oauth_login(request):
    email = request.data.get("email")

    if not email:
        return Response({"error": "Email required"}, status=400)

    user, _ = User.objects.get_or_create(
        email=email,
        defaults={"username": email}
    )

    refresh = RefreshToken.for_user(user)

    return Response({
        "access": str(refresh.access_token),
        "refresh": str(refresh),
    })