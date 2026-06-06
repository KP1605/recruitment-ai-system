from django.db import models

from candidates.models import Candidate


class Interview(models.Model):
    class InterviewTypeChoices(models.TextChoices):
        HR = "HR", "HR"
        TECHNICAL = "Technical", "Technical"

    class StatusChoices(models.TextChoices):
        SCHEDULED = "Scheduled", "Scheduled"
        COMPLETED = "Completed", "Completed"

    candidate = models.ForeignKey(
        Candidate, on_delete=models.CASCADE, related_name="interviews"
    )
    interview_type = models.CharField(max_length=20, choices=InterviewTypeChoices.choices)
    interview_date = models.DateTimeField()
    status = models.CharField(
        max_length=20, choices=StatusChoices.choices, default=StatusChoices.SCHEDULED
    )

    def __str__(self):
        return f"{self.candidate} - {self.interview_type} ({self.interview_date})"
