from rest_framework import permissions, viewsets

from accounts.permissions import IsHR

from .models import CallLog
from .serializers import CallLogSerializer


class CallLogViewSet(viewsets.ModelViewSet):
    queryset = CallLog.objects.select_related("candidate").all().order_by("-created_at")
    serializer_class = CallLogSerializer
    permission_classes = [permissions.IsAuthenticated, IsHR]
