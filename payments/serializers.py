from decimal import Decimal

from rest_framework import serializers

from .models import PaymentRecord, RateConfirmation


class PaymentRecordSerializer(serializers.ModelSerializer):
    candidate_name = serializers.SerializerMethodField()

    def get_candidate_name(self, obj):
        return f"{obj.candidate.first_name} {obj.candidate.last_name}"

    class Meta:
        model = PaymentRecord
        fields = [
            "id",
            "candidate",
            "candidate_name",
            "client_name",
            "vendor_name",
            "billing_amount",
            "due_date",
            "payment_status",
            "invoice_status",
            "notes",
            "created_at",
        ]
        read_only_fields = ["created_at"]

    def validate_billing_amount(self, value):
        if value is None or value <= Decimal("0"):
            raise serializers.ValidationError("Billing amount must be greater than 0.")
        return value

    def validate(self, attrs):
        required_fields = [
            "candidate",
            "client_name",
            "vendor_name",
            "billing_amount",
            "due_date",
            "payment_status",
            "invoice_status",
        ]
        missing_fields = [field for field in required_fields if attrs.get(field) in [None, ""]]
        if missing_fields:
            raise serializers.ValidationError(
                {field: ["This field is required."] for field in missing_fields}
            )
        return attrs


class RateConfirmationSerializer(serializers.ModelSerializer):
    candidate_name = serializers.SerializerMethodField(read_only=True)

    def get_candidate_name(self, obj):
        return f"{obj.candidate.first_name} {obj.candidate.last_name}"

    class Meta:
        model = RateConfirmation
        fields = [
            "id",
            "candidate",
            "candidate_name",
            "client_name",
            "confirmed_rate",
            "confirmation_date",
            "created_at",
        ]
        read_only_fields = ["created_at", "candidate_name"]
