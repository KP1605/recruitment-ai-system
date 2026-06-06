from django.db import models

from candidates.models import Candidate


class PaymentRecord(models.Model):
    class PaymentStatusChoices(models.TextChoices):
        PAID = "Paid", "Paid"
        PENDING = "Pending", "Pending"

    class InvoiceStatusChoices(models.TextChoices):
        SENT = "Sent", "Sent"
        PAID = "Paid", "Paid"
        PENDING = "Pending", "Pending"

    candidate = models.ForeignKey(
        Candidate, on_delete=models.CASCADE, related_name="payment_records"
    )
    client_name = models.CharField(max_length=255)
    vendor_name = models.CharField(max_length=255)
    billing_amount = models.DecimalField(max_digits=12, decimal_places=2)
    due_date = models.DateField()
    payment_status = models.CharField(max_length=20, choices=PaymentStatusChoices.choices)
    invoice_status = models.CharField(max_length=20, choices=InvoiceStatusChoices.choices)
    notes = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.client_name} - {self.candidate}"


class RateConfirmation(models.Model):
    candidate = models.ForeignKey(
        Candidate, on_delete=models.CASCADE, related_name="rate_confirmations"
    )
    client_name = models.CharField(max_length=255)
    confirmed_rate = models.DecimalField(max_digits=12, decimal_places=2)
    confirmation_date = models.DateField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.candidate} - {self.client_name} ({self.confirmed_rate})"
