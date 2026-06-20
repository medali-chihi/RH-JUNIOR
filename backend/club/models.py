from django.db import models

class Member(models.Model):
    STATUS_CHOICES = [
        ('active', 'Actif'),
        ('excluded', 'Exclu'),
    ]

    CATEGORY_CHOICES = [
        ('bureau', 'Bureau'),
        ('senior', 'Senior'),
        ('junior', 'Junior'),
    ]

    POLE_CHOICES = [
        ('marketing', 'Marketing'),
        ('commercial', 'Commercial'),
        ('projet', 'Projet'),
    ]

    name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    phone = models.CharField(max_length=20, blank=True, null=True)
    join_date = models.DateField(auto_now_add=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='active')
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES, default='junior')
    pole = models.CharField(max_length=20, choices=POLE_CHOICES, default='projet')

    def __str__(self):
        return self.name

    class Meta:
        verbose_name = "Membre"
        verbose_name_plural = "Membres"


class Attendance(models.Model):
    TYPE_CHOICES = [
        ('present', 'Présent'),
        ('absent', 'Absent'),
    ]
    SOURCE_CHOICES = [
        ('reunion', 'Réunion'),
        ('formation', 'Formation'),
    ]

    member = models.ForeignKey(Member, on_delete=models.CASCADE, related_name='attendances')
    date = models.DateField()
    type = models.CharField(max_length=20, choices=TYPE_CHOICES, default='present')
    source = models.CharField(max_length=20, choices=SOURCE_CHOICES, default='reunion')

    class Meta:
        unique_together = ('member', 'date', 'source')
        verbose_name = "Présence"
        verbose_name_plural = "Présences"


class Discipline(models.Model):
    member = models.ForeignKey(Member, on_delete=models.CASCADE, related_name='blames')
    date = models.DateField(auto_now_add=True)
    reason = models.TextField(default="3 absences accumulées")

    def __str__(self):
        return f"Blâme - {self.member} - {self.date}"

    class Meta:
        verbose_name = "Blâme"
        verbose_name_plural = "Blâmes"