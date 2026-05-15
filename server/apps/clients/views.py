from rest_framework import viewsets, filters
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Client
from .serializers import ClientSerializer


class ClientViewSet(viewsets.ModelViewSet):
    queryset = Client.objects.all()
    serializer_class = ClientSerializer
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['company_name', 'contact_name', 'email']
    ordering_fields = ['company_name', 'created_at']

    @action(detail=True, methods=['get'])
    def projects(self, request, pk=None):
        client = self.get_object()
        from apps.projects.serializers import ProjectSerializer
        return Response(ProjectSerializer(client.projects.all(), many=True).data)
