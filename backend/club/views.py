from rest_framework import viewsets
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Member, Attendance, Discipline  # احذف Event من هنا
from .serializers import MemberSerializer, AttendanceSerializer, DisciplineSerializer

# ViewSets للـ API الأساسية
class MemberViewSet(viewsets.ModelViewSet):
    queryset = Member.objects.all()
    serializer_class = MemberSerializer

class AttendanceViewSet(viewsets.ModelViewSet):
    queryset = Attendance.objects.all()
    serializer_class = AttendanceSerializer

class DisciplineViewSet(viewsets.ModelViewSet):
    queryset = Discipline.objects.all()
    serializer_class = DisciplineSerializer

# احذف class EventViewSet كامل

# Endpoint خاص للـ Dashboard
@api_view(['GET'])
def dashboard_stats(request):
    total_members = Member.objects.count()
    active_members = Member.objects.filter(status='active').count()
    excluded_members = Member.objects.filter(status='excluded').count()
    total_blames = Discipline.objects.count()

    # Membres à risque: عندهم 1 بلاغ
    at_risk_members = []
    for member in Member.objects.filter(status='active'):
        blames_count = member.blames.count()
        if blames_count == 1:
            initials = ""
            if member.name:
                names = member.name.split()
                initials = names[0][0].upper() if len(names) > 0 else ""
                if len(names) > 1:
                    initials += names[1][0].upper()
            at_risk_members.append({
                "name": member.name,
                "blames": blames_count,
                "initials": initials or "??"
            })

    data = {
        "total_members": total_members,
        "active_members": active_members,
        "excluded_members": excluded_members,
        "total_blames": total_blames,
        "at_risk_members": at_risk_members
    }
    return Response(data)