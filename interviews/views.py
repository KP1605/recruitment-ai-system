from rest_framework import permissions, viewsets

from accounts.permissions import IsHyderabad

from .models import Interview
from .serializers import InterviewSerializer


class InterviewViewSet(viewsets.ModelViewSet):
    queryset = Interview.objects.select_related("candidate").all().order_by("-interview_date")
    serializer_class = InterviewSerializer
    permission_classes = [permissions.IsAuthenticated, IsHyderabad]
