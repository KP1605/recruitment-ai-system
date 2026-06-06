from rest_framework import permissions, viewsets
from rest_framework.parsers import FormParser, MultiPartParser

from accounts.permissions import IsHR

from .models import Candidate
from .serializers import CandidateSerializer


class CandidateViewSet(viewsets.ModelViewSet):
    queryset = Candidate.objects.all().order_by("-created_at")
    serializer_class = CandidateSerializer
    permission_classes = [permissions.IsAuthenticated, IsHR]
    parser_classes = [MultiPartParser, FormParser]
