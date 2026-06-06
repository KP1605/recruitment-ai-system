from django.contrib import admin

from .models import Candidate


@admin.register(Candidate)
class CandidateAdmin(admin.ModelAdmin):
    list_display = ("id", "first_name", "last_name", "email", "technology", "status")
    list_filter = ("status", "technology")
    search_fields = ("first_name", "last_name", "email")
