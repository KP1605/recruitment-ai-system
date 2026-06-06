from rest_framework import serializers

from .models import CallLog


class CallLogSerializer(serializers.ModelSerializer):
    class Meta:
        model = CallLog
        fields = [
            "id",
            "candidate",
            "phone_number",
            "call_status",
            "candidate_interest",
            "number_of_calls",
            "follow_up_required",
            "follow_up_date",
            "created_at",
        ]
        read_only_fields = ["created_at"]
