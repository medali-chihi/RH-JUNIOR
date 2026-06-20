from django.contrib import admin
from .models import Member, Attendance, Discipline  # احذف Event من هنا

@admin.register(Member)
class MemberAdmin(admin.ModelAdmin):
    list_display = ('name', 'email', 'pole', 'category', 'status', 'join_date')
    search_fields = ('name', 'email')
    list_filter = ('pole', 'category', 'status')

@admin.register(Attendance)
class AttendanceAdmin(admin.ModelAdmin):
    list_display = ('member', 'date', 'type', 'source')
    list_filter = ('type', 'source', 'date')

@admin.register(Discipline)
class DisciplineAdmin(admin.ModelAdmin):
    list_display = ('member', 'date', 'reason')
    list_filter = ('date',)