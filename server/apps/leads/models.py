from django.db import models
from apps.clients.models import Client


class Lead(models.Model):
    STATUS_CHOICES = [
        ('new', 'New'),
        ('contacted', 'Contacted'),
        ('qualified', 'Qualified'),
        ('converted', 'Converted'),
        ('lost', 'Lost'),
    ]
    SERVICE_CHOICES = [
        ('me_design', 'M&E Design'),
        ('commissioning', 'Commissioning & Validation'),
        ('feasibility', 'Feasibility Study'),
        ('asset_mgmt', 'Asset Lifecycle Management'),
        ('data_center', 'Data Center Engineering'),
        ('project_mgmt', 'Project Management'),
    ]

    first_name = models.CharField(max_length=100)
    last_name = models.CharField(max_length=100)
    email = models.EmailField()
    company = models.CharField(max_length=255)
    phone = models.CharField(max_length=30, blank=True)
    service_interest = models.CharField(max_length=50, choices=SERVICE_CHOICES)
    project_brief = models.TextField(blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='new')
    score = models.IntegerField(default=0)
    converted_client = models.ForeignKey(
        Client, null=True, blank=True,
        on_delete=models.SET_NULL, related_name='lead_conversions'
    )
    source = models.CharField(max_length=100, default='website')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'leads'
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.first_name} {self.last_name} — {self.company}"

    def calculate_score(self):
        """Basic lead scoring based on service type, brief detail, and status."""
        score = 0
        high_value_services = ['data_center', 'me_design', 'commissioning']
        score += 30 if self.service_interest in high_value_services else 15
        if self.project_brief and len(self.project_brief) > 100:
            score += 20
        if self.status == 'qualified':
            score += 30
        elif self.status == 'contacted':
            score += 10
        if self.company:
            score += 20
        self.score = min(score, 100)
        return self.score
