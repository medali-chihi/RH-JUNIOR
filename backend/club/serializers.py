from rest_framework import serializers
from .models import Member, Attendance, Discipline

class AttendanceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Attendance
        fields = '__all__'

class DisciplineSerializer(serializers.ModelSerializer):
    class Meta:
        model = Discipline
        fields = '__all__'

class MemberSerializer(serializers.ModelSerializer):
    attendances = AttendanceSerializer(many=True, read_only=True)
    blames = DisciplineSerializer(many=True, read_only=True)

    absences_count = serializers.SerializerMethodField()
    presences_count = serializers.SerializerMethodField()
    blames_count = serializers.SerializerMethodField()
    formations_count = serializers.SerializerMethodField()
    reunions_count = serializers.SerializerMethodField()

    def get_absences_count(self, obj):
        return obj.attendances.filter(type='absent').count()

    def get_presences_count(self, obj):
        return obj.attendances.filter(type='present').count()

    def get_blames_count(self, obj):
        return obj.blames.count()

    def get_formations_count(self, obj):
        return obj.attendances.filter(source='formation', type='present').count()

    def get_reunions_count(self, obj):
        return obj.attendances.filter(source='reunion', type='present').count()

    class Meta:
        model = Member
        fields = ['id', 'name', 'email', 'phone', 'join_date', 'status', 'category', 'pole',
                  'attendances', 'blames', 'absences_count', 'presences_count', 'blames_count',
                  'formations_count', 'reunions_count']