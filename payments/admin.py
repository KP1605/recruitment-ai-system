from django.contrib import admin

from .models import PaymentRecord, RateConfirmation


@admin.register(PaymentRecord)
class PaymentRecordAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "candidate",
        "client_name",
        "vendor_name",
        "billing_amount",
        "due_date",
        "payment_status",
        "invoice_status",
        "created_at",
    )
    list_filter = ("payment_status", "invoice_status", "due_date")
    search_fields = (
        "candidate__first_name",
        "candidate__last_name",
        "client_name",
        "vendor_name",
    )


@admin.register(RateConfirmation)
class RateConfirmationAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "candidate",
        "client_name",
        "confirmed_rate",
        "confirmation_date",
        "created_at",
    )
    list_filter = ("confirmation_date",)
    search_fields = ("candidate__first_name", "candidate__last_name", "client_name")
