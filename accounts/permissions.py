from rest_framework.permissions import BasePermission


class RolePermission(BasePermission):
    allowed_roles = []

    def has_permission(self, request, view):
        return bool(
            request.user
            and request.user.is_authenticated
            and request.user.role in self.allowed_roles
        )


class IsHR(RolePermission):
    allowed_roles = ["HR", "ADMIN"]


class IsAccounts(RolePermission):
    allowed_roles = ["ACCOUNTS", "ADMIN"]


class IsHyderabad(RolePermission):
    allowed_roles = ["HYDERABAD", "ADMIN"]


class IsAdmin(RolePermission):
    allowed_roles = ["ADMIN"]
