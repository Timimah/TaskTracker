from django.contrib import admin

# Register your models here.
from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from .models import User, Task


@admin.register(User)
class UserAdmin(BaseUserAdmin):
    """
    Custom User admin with role display.
    """
    list_display = ['username', 'email', 'role', 'is_staff', 'date_joined']
    list_filter = ['is_staff', 'is_superuser', 'groups']
    search_fields = ['username', 'email']


@admin.register(Task)
class TaskAdmin(admin.ModelAdmin):
    """
    Task admin panel configuration.
    """
    list_display = ['title', 'owner', 'is_completed', 'created_at']
    list_filter = ['is_completed', 'created_at']
    search_fields = ['title', 'description', 'owner__username']
    readonly_fields = ['created_at', 'updated_at']

    fieldsets = (
        ('Task Information', {
            'fields': ('title', 'description', 'is_completed', 'owner')
        }),
        ('Timestamps', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
    )