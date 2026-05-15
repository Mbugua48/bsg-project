from rest_framework.views import APIView
from rest_framework.response import Response
from django.utils import timezone
from datetime import timedelta


class DashboardOverviewView(APIView):
    def get(self, request):
        from apps.clients.models import Client
        from apps.leads.models import Lead
        from apps.projects.models import Project
        from apps.staff.models import StaffMember

        now = timezone.now()
        month_start = now.replace(day=1, hour=0, minute=0, second=0, microsecond=0)

        total_projects = Project.objects.count()
        completed_projects = Project.objects.filter(status='completed').count()

        return Response({
            'total_clients': Client.objects.count(),
            'active_projects': Project.objects.exclude(status='completed').count(),
            'leads_this_month': Lead.objects.filter(created_at__gte=month_start).count(),
            'total_staff': StaffMember.objects.filter(is_active=True).count(),
            'completion_rate': round(
                (completed_projects / total_projects * 100) if total_projects else 0, 1
            ),
            'risk_flagged_projects': Project.objects.filter(is_risk_flagged=True).count(),
            'recent_leads': Lead.objects.filter(created_at__gte=month_start).count(),
        })
