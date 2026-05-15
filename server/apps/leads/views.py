from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from .models import Lead
from .serializers import LeadSerializer
from apps.clients.models import Client
from apps.clients.serializers import ClientSerializer


class LeadViewSet(viewsets.ModelViewSet):
    queryset = Lead.objects.all()
    serializer_class = LeadSerializer

    def get_permissions(self):
        # Allow unauthenticated POST from website contact form
        if self.action == 'create':
            return [AllowAny()]
        return super().get_permissions()

    @action(detail=True, methods=['post'])
    def convert(self, request, pk=None):
        """Convert a lead into a client."""
        lead = self.get_object()
        if lead.status == 'converted':
            return Response({'error': 'Lead already converted to client.'}, status=400)

        client = Client.objects.create(
            company_name=lead.company,
            contact_name=f"{lead.first_name} {lead.last_name}",
            email=lead.email,
            phone=lead.phone,
        )
        lead.status = 'converted'
        lead.converted_client = client
        lead.save()
        print(f"[EMAIL SIMULATED] Welcome email sent to new client: {client.email}")
        return Response({
            'message': 'Lead successfully converted to client.',
            'client': ClientSerializer(client).data
        }, status=201)
