from rest_framework import serializers
from .models import Project, Milestone
from apps.staff.serializers import StaffMemberSerializer


class MilestoneSerializer(serializers.ModelSerializer):
    class Meta:
        model = Milestone
        fields = '__all__'


class ProjectSerializer(serializers.ModelSerializer):
    milestones = MilestoneSerializer(many=True, read_only=True)
    assigned_engineers_detail = StaffMemberSerializer(
        source='assigned_engineers', many=True, read_only=True
    )
    client_name = serializers.CharField(source='client.company_name', read_only=True)

    class Meta:
        model = Project
        fields = '__all__'
