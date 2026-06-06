from rest_framework import permissions, viewsets

from accounts.permissions import IsAccounts, IsHyderabad

from .models import PaymentRecord, RateConfirmation
from .serializers import PaymentRecordSerializer, RateConfirmationSerializer


class PaymentRecordViewSet(viewsets.ModelViewSet):
    queryset = PaymentRecord.objects.select_related("candidate").all().order_by("-created_at")
    serializer_class = PaymentRecordSerializer
    permission_classes = [permissions.IsAuthenticated, IsAccounts]


class RateConfirmationViewSet(viewsets.ModelViewSet):
    queryset = RateConfirmation.objects.select_related("candidate").all().order_by("-created_at")
    serializer_class = RateConfirmationSerializer
    permission_classes = [permissions.IsAuthenticated, IsHyderabad]
