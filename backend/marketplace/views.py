from django.shortcuts import render
from rest_framework import viewsets, permissions
from .models import Session
from .serializers import SessionSerializer
from rest_framework.permissions import IsAuthenticated

class SessionViewSet(viewsets.ModelViewSet):
    queryset = Session.objects.all()
    serializer_class = SessionSerializer
    permission_classes = [IsAuthenticated]  # ✅ ADD THIS

    def perform_create(self, serializer):
        serializer.save(creator=self.request.user)
def get_queryset(self):
    if self.request.user.role == 'creator':
        return Session.objects.filter(creator=self.request.user)
    return Session.objects.all()   
# Create your views here.
