from django.contrib import admin

from .models import Interview


@admin.register(Interview)
class InterviewAdmin(admin.ModelAdmin):
    list_display = ("id", "candidate", "interview_type", "interview_date", "status")
    list_filter = ("interview_type", "status")
