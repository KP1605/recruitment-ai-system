from django.db import models

from candidates.models import Candidate


class CallLog(models.Model):
    class CallStatusChoices(models.TextChoices):
        PICKED_UP = "Picked Up", "Picked Up"
        NOT_PICKED_UP = "Not Picked Up", "Not Picked Up"

    class CandidateInterestChoices(models.TextChoices):
        INTERESTED = "Interested", "Interested"
        NOT_INTERESTED = "Not Interested", "Not Interested"

    candidate = models.ForeignKey(
        Candidate, on_delete=models.CASCADE, related_name="call_logs"
    )
    phone_number = models.CharField(max_length=20)
    call_status = models.CharField(max_length=20, choices=CallStatusChoices.choices)
    candidate_interest = models.CharField(
        max_length=20, choices=CandidateInterestChoices.choices
    )
    number_of_calls = models.IntegerField()
    follow_up_required = models.BooleanField()
    follow_up_date = models.DateField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.candidate} - {self.call_status}"
