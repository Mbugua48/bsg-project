from django.db import models
from django.contrib.auth.models import User


class StaffMember(models.Model):
    ROLE_CHOICES = [
        ('admin', 'Admin'),
        ('project_manager', 'Project Manager'),
        ('senior_engineer', 'Senior Engineer'),
        ('engineer', 'Engineer'),
    ]
    SPECIALIZATION_CHOICES = [
        ('mechanical', 'Mechanical'),
        ('electrical', 'Electrical'),
        ('hydraulic', 'Hydraulic'),
        ('residential', 'Residential'),
        ('project_management', 'Project Management'),
        ('general', 'General'),
    ]

    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='staffmember')
    role = models.CharField(max_length=30, choices=ROLE_CHOICES)
    specialization = models.CharField(max_length=50, choices=SPECIALIZATION_CHOICES, default='general')
    phone = models.CharField(max_length=30, blank=True)
    bio = models.TextField(blank=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'staff_members'

    def __str__(self):
        return f"{self.user.get_full_name()} ({self.role})"

    @property
    def workload(self):
        return self.assigned_projects.filter(
            status__in=['planning', 'design', 'commissioning']
        ).count()
