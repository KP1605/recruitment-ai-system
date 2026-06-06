from django.contrib import admin

from .models import CallLog


@admin.register(CallLog)
class CallLogAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "candidate",
        "phone_number",
        "call_status",
        "candidate_interest",
        "number_of_calls",
        "follow_up_required",
        "follow_up_date",
        "created_at",
    )
    list_filter = ("call_status", "candidate_interest", "follow_up_required")
    search_fields = ("candidate__first_name", "candidate__last_name", "phone_number")
