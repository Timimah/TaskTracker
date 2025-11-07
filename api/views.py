from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated
from django.contrib.auth.models import Group
from .models import User, Task
from .serializers import UserSerializer, TaskSerializer
from .permissions import IsOwnerOrReadOnly, IsManagerRole


class UserViewSet(viewsets.ModelViewSet):
    """
    ViewSet for User management.
    - Registration is open to all (POST)
    - Listing users requires Manager role
    """
    queryset = User.objects.all()
    serializer_class = UserSerializer

    def get_permissions(self):
        """
        Allow registration without authentication.
        'me' action requires authentication only.
        Other actions require Manager role.
        """
        if self.action == 'create':
            return [AllowAny()]
        if self.action == 'me':
            return [IsAuthenticated()]
        return [IsAuthenticated(), IsManagerRole()]

    @action(detail=False, methods=['get'], permission_classes=[IsAuthenticated])
    def me(self, request):
        """
        Get current user's profile information including role.
        """
        user = request.user
        return Response({
            'id': user.id,
            'username': user.username,
            'email': user.email,
            'role': user.role,  # This uses the @property we defined
            'date_joined': user.date_joined
        })

    @action(detail=True, methods=['post'], permission_classes=[IsManagerRole])
    def promote(self, request, pk=None):
        """
        Promote a user to Manager role.
        Only accessible by existing Managers.
        """
        user = self.get_object()

        # Remove from Member group
        member_group = Group.objects.get(name='Member')
        user.groups.remove(member_group)

        # Add to Manager group
        manager_group, created = Group.objects.get_or_create(name='Manager')
        user.groups.add(manager_group)

        return Response(
            {
                'status': 'success',
                'message': f'User {user.username} promoted to Manager',
                'role': user.role
            },
            status=status.HTTP_200_OK
        )

    @action(detail=True, methods=['post'], permission_classes=[IsManagerRole])
    def demote(self, request, pk=None):
        """
        Demote a Manager to Member role.
        Only accessible by existing Managers.
        """
        user = self.get_object()

        # Remove from Manager group
        manager_group = Group.objects.get(name='Manager')
        user.groups.remove(manager_group)

        # Add to Member group
        member_group, created = Group.objects.get_or_create(name='Member')
        user.groups.add(member_group)

        return Response(
            {
                'status': 'success',
                'message': f'User {user.username} demoted to Member',
                'role': user.role
            },
            status=status.HTTP_200_OK
        )


class TaskViewSet(viewsets.ModelViewSet):
    """
    ViewSet for Task CRUD operations.
    - Users can only see and manage their own tasks
    - Tasks are automatically assigned to the logged-in user
    """
    serializer_class = TaskSerializer
    permission_classes = [IsAuthenticated, IsOwnerOrReadOnly]

    def get_queryset(self):
        """
        Return tasks owned by the current user.
        Managers can see all tasks if 'all=true' query param is provided.
        """
        user = self.request.user

        # Allow managers to view all tasks with ?all=true
        if user.groups.filter(name='Manager').exists() and \
                self.request.query_params.get('all') == 'true':
            return Task.objects.all()

        # Default: return only user's own tasks
        return Task.objects.filter(owner=user)

    def perform_create(self, serializer):
        """
        Automatically assign the task to the logged-in user.
        """
        serializer.save(owner=self.request.user)