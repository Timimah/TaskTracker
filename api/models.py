from django.db import models

# Create your models here.
from django.contrib.auth.models import AbstractUser, Group
from django.db import models


class User(AbstractUser):
    """
    Custom User model extending Django's AbstractUser.
    Roles are managed via Django Groups (Member, Manager).
    """
    email = models.EmailField(unique=True)

    class Meta:
        verbose_name = 'User'
        verbose_name_plural = 'Users'

    def __str__(self):
        return self.username

    @property
    def role(self):
        """
        Returns the user's role based on group membership.
        """
        if self.groups.filter(name='Manager').exists():
            return 'Manager'
        return 'Member'

    def save(self, *args, **kwargs):
        """
        Override save to assign default 'Member' group to new users.
        """
        is_new = self.pk is None
        super().save(*args, **kwargs)

        if is_new:
            # Assign 'Member' group by default
            member_group, created = Group.objects.get_or_create(name='Member')
            self.groups.add(member_group)


class Task(models.Model):
    """
    Task model for managing user tasks.
    Each task belongs to a specific user (owner).
    """
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    is_completed = models.BooleanField(default=False)
    owner = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='tasks'
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name = 'Task'
        verbose_name_plural = 'Tasks'

    def __str__(self):
        return f"{self.title} - {self.owner.username}"