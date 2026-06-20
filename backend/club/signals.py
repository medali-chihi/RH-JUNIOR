from django.db.models.signals import post_save, post_delete
from django.dispatch import receiver
from django.core.mail import send_mail
from django.conf import settings
from .models import Attendance, Discipline, Member

# -------------------------------
# Signal 1: عند إضافة أو حذف غياب
# -------------------------------
@receiver([post_save, post_delete], sender=Attendance)
def update_blames_on_attendance_change(sender, instance, **kwargs):
    member = instance.member

    # نحسب عدد الغيابات الحالي ديناميكي
    absences_count = Attendance.objects.filter(member=member, type='absent').count()

    # نحسب عدد البلاغات الحالي
    current_blames_count = Discipline.objects.filter(member=member).count()

    # عدد البلاغات اللي لازم يكون عندو بناءً على الغيابات (كل 3 غيابات = 1 بلاغ)
    expected_blames = absences_count // 3

    # إذا عدد البلاغات أقل من المتوقع → نضيف بلاغ جديد
    if expected_blames > current_blames_count:
        Discipline.objects.create(
            member=member,
            reason=f"Blâme automatique : {absences_count} absences accumulées (3 absences = 1 blâme)"
        )
        print(f"[SIGNAL] Blâme automatique ajouté à {member.name} (غيابات: {absences_count})")

        # إرسال إيميل
        send_mail(
            subject="Avertissement : Blâme pour absences",
            message=f"Bonjour {member.name},\n\nVous avez reçu un blâme automatique pour avoir accumulé {absences_count} absences.\n\nCordialement,\nPlateforme RH",
            from_email='no-reply@club.com',
            recipient_list=[member.email],
            fail_silently=False,
        )

# -------------------------------
# Signal 2: عند إضافة بلاغ → نتحقق من الإقصاء
# -------------------------------
@receiver(post_save, sender=Discipline)
def check_exclusion_on_blame(sender, instance, created, **kwargs):
    if created:
        member = instance.member
        blames_count = Discipline.objects.filter(member=member).count()

        if blames_count >= 2 and member.status != 'excluded':
            member.status = 'excluded'
            member.save(update_fields=['status'])
            print(f"[SIGNAL] {member.name} a été exclu automatiquement (بلاغات: {blames_count})")

            # إرسال إيميل الإقصاء
            send_mail(
                subject="Notification : Exclusion du club",
                message=f"Bonjour {member.name},\n\nSuite à l'accumulation de {blames_count} blâmes, vous avez été exclu du club.\n\nCordialement,\nPlateforme RH",
                from_email='no-reply@club.com',
                recipient_list=[member.email],
                fail_silently=False,
            )