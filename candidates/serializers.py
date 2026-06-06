from rest_framework import serializers

from .models import Candidate


class CandidateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Candidate
        fields = [
            "id",
            "first_name",
            "last_name",
            "email",
            "phone",
            "technology",
            "visa_status",
            "experience",
            "work_history",
            "status",
            "resume",
            "created_at",
        ]
        read_only_fields = ["created_at"]
