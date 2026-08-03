class AppException(Exception):
    """Base exception for application."""
    pass


class ResourceNotFoundException(AppException):
    def __init__(self, resource: str):
        self.resource = resource
        super().__init__(f"{resource} not found.")


class DuplicateResourceException(AppException):
    def __init__(self, resource: str):
        self.resource = resource
        super().__init__(f"{resource} already exists.")


class UnauthorizedException(AppException):
    def __init__(self, message: str = "Unauthorized"):
        super().__init__(message)


class ForbiddenException(AppException):
    def __init__(self, message: str = "Forbidden"):
        super().__init__(message)


class ValidationException(AppException):
    def __init__(self, message: str):
        super().__init__(message)