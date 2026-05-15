from rest_framework import serializers
from django.contrib.auth.models import User
from .models import StaffMember


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'first_name', 'last_name', 'email']


class StaffMemberSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    full_name = serializers.SerializerMethodField()
    workload = serializers.IntegerField(read_only=True)

    class Meta:
        model = StaffMember
        fields = '__all__'

    def get_full_name(self, obj):
        return obj.user.get_full_name()


class StaffCreateSerializer(serializers.Serializer):
    first_name = serializers.CharField()
    last_name = serializers.CharField()
    email = serializers.EmailField()
    username = serializers.CharField()
    password = serializers.CharField(write_only=True)
    role = serializers.ChoiceField(choices=StaffMember.ROLE_CHOICES)
    specialization = serializers.ChoiceField(choices=StaffMember.SPECIALIZATION_CHOICES)
    phone = serializers.CharField(required=False, allow_blank=True)

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password'],
            first_name=validated_data['first_name'],
            last_name=validated_data['last_name'],
        )
        staff = StaffMember.objects.create(
            user=user,
            role=validated_data['role'],
            specialization=validated_data['specialization'],
            phone=validated_data.get('phone', ''),
        )
        return staff
