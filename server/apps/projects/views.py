from rest_framework import viewsets, filters
from rest_framework.decorators import action
from rest_framework.response import Response
from django.http import JsonResponse
from .models import Project, Milestone
from .serializers import ProjectSerializer, MilestoneSerializer
import json


class ProjectViewSet(viewsets.ModelViewSet):
    queryset = Project.objects.select_related('client').prefetch_related(
        'assigned_engineers', 'milestones'
    ).all()
    serializer_class = ProjectSerializer
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['title', 'client__company_name']
    ordering_fields = ['created_at', 'status', 'progress_percent']

    def get_queryset(self):
        qs = super().get_queryset()
        user = self.request.user
        # Engineers only see their assigned projects
        if hasattr(user, 'staffmember') and user.staffmember.role == 'engineer':
            qs = qs.filter(assigned_engineers=user.staffmember)
        return qs

    @action(detail=True, methods=['post'])
    def toggle_risk(self, request, pk=None):
        project = self.get_object()
        project.is_risk_flagged = not project.is_risk_flagged
        project.risk_notes = request.data.get('risk_notes', project.risk_notes)
        project.save()
        return Response({'is_risk_flagged': project.is_risk_flagged})

    @action(detail=True, methods=['get'])
    def export(self, request, pk=None):
        """Export project summary as JSON."""
        project = self.get_object()
        data = {
            'project': ProjectSerializer(project).data,
            'milestones_summary': {
                'total': project.milestones.count(),
                'completed': project.milestones.filter(is_completed=True).count(),
            },
            'exported_at': project.updated_at.isoformat(),
        }
        return JsonResponse(data)

    @action(detail=True, methods=['get', 'post'])
    def milestones(self, request, pk=None):
        project = self.get_object()
        if request.method == 'GET':
            return Response(MilestoneSerializer(project.milestones.all(), many=True).data)
        data = request.data.copy()
        data['project'] = project.id
        s = MilestoneSerializer(data=data)
        s.is_valid(raise_exception=True)
        s.save()
        return Response(s.data, status=201)


class MilestoneViewSet(viewsets.ModelViewSet):
    queryset = Milestone.objects.all()
    serializer_class = MilestoneSerializer
