from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from club.views import MemberViewSet, AttendanceViewSet, DisciplineViewSet, dashboard_stats  # احذف EventViewSet من هنا

router = DefaultRouter()
router.register(r'members', MemberViewSet)
router.register(r'attendances', AttendanceViewSet)
router.register(r'disciplines', DisciplineViewSet)
# احذف السطر ده كامل
# router.register(r'events', EventViewSet)

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include(router.urls)),
    path('api/dashboard/', dashboard_stats),
]