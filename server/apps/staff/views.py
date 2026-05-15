from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import StaffMember
from .serializers import StaffMemberSerializer, StaffCreateSerializer


class StaffViewSet(viewsets.ModelViewSet):
    queryset = StaffMember.objects.select_related('user').all()
    serializer_class = StaffMemberSerializer

    def create(self, request, *args, **kwargs):
        s = StaffCreateSerializer(data=request.data)
        s.is_valid(raise_exception=True)
        staff = s.save()
        return Response(StaffMemberSerializer(staff).data, status=201)

    @action(detail=True, methods=['get'])
    def workload(self, request, pk=None):
        staff = self.get_object()
        from apps.projects.serializers import ProjectSerializer
        projects = staff.assigned_projects.filter(
            status__in=['planning', 'design', 'commissioning']
        )
        return Response({
            'staff_member': StaffMemberSerializer(staff).data,
            'active_project_count': projects.count(),
            'projects': ProjectSerializer(projects, many=True).data,
        })
