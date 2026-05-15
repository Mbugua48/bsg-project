from django.db import models
from apps.clients.models import Client
from apps.staff.models import StaffMember


class Project(models.Model):
    STATUS_CHOICES = [
        ('planning', 'Planning'),
        ('design', 'Design'),
        ('commissioning', 'Commissioning'),
        ('completed', 'Completed'),
        ('on_hold', 'On Hold'),
    ]
    SERVICE_TYPES = [
        ('me_design', 'M&E Engineering Design'),
        ('commissioning', 'Commissioning & Validation'),
        ('feasibility', 'Feasibility Study'),
        ('asset_mgmt', 'Asset Lifecycle Management'),
        ('data_center', 'Data Center Engineering'),
        ('project_mgmt', 'Project Management'),
    ]

    title = models.CharField(max_length=255)
    client = models.ForeignKey(Client, on_delete=models.PROTECT, related_name='projects')
    service_type = models.CharField(max_length=50, choices=SERVICE_TYPES)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='planning')
    assigned_engineers = models.ManyToManyField(
        StaffMember, blank=True, related_name='assigned_projects'
    )
    description = models.TextField(blank=True)
    start_date = models.DateField(null=True, blank=True)
    end_date = models.DateField(null=True, blank=True)
    contract_value = models.DecimalField(max_digits=15, decimal_places=2, null=True, blank=True)
    progress_percent = models.IntegerField(default=0)
    is_risk_flagged = models.BooleanField(default=False)
    risk_notes = models.TextField(blank=True)
    notes = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'projects'
        ordering = ['-created_at']

    def __str__(self):
        return self.title


class Milestone(models.Model):
    project = models.ForeignKey(Project, on_delete=models.CASCADE, related_name='milestones')
    title = models.CharField(max_length=255)
    description = models.TextField(blank=True)
    due_date = models.DateField(null=True, blank=True)
    is_completed = models.BooleanField(default=False)
    completed_at = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'milestones'
        ordering = ['due_date']

    def __str__(self):
        return f"{self.project.title} — {self.title}"
