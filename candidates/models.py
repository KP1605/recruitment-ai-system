from django.db import models


class Candidate(models.Model):
    class StatusChoices(models.TextChoices):
        NEW = "New", "New"
        SCREENING = "Screening", "Screening"
        INTERVIEW = "Interview", "Interview"
        HIRED = "Hired", "Hired"
        REJECTED = "Rejected", "Rejected"

    first_name = models.CharField(max_length=100)
    last_name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    phone = models.CharField(max_length=20)
    technology = models.CharField(max_length=100)
    visa_status = models.CharField(max_length=100)
    experience = models.DecimalField(max_digits=4, decimal_places=1)
    work_history = models.TextField()
    status = models.CharField(
        max_length=20, choices=StatusChoices.choices, default=StatusChoices.NEW
    )
    resume = models.FileField(upload_to="resumes/")
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.first_name} {self.last_name}"
