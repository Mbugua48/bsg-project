from rest_framework import serializers
from .models import Lead


class LeadSerializer(serializers.ModelSerializer):
    score_label = serializers.SerializerMethodField()
    full_name = serializers.SerializerMethodField()

    class Meta:
        model = Lead
        fields = '__all__'

    def get_score_label(self, obj):
        if obj.score >= 80:
            return 'Hot'
        elif obj.score >= 60:
            return 'Warm'
        return 'Cold'

    def get_full_name(self, obj):
        return f"{obj.first_name} {obj.last_name}"

    def create(self, validated_data):
        lead = Lead(**validated_data)
        lead.calculate_score()
        lead.save()
        # Simulate email notification
        print(f"[EMAIL SIMULATED] New lead notification: {lead.first_name} {lead.last_name} from {lead.company}")
        return lead
