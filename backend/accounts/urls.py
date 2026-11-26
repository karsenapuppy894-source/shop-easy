from django.urls import path

from .views import (
    RegisterView,
    LoginView,
    ProfileView,
    CurrentUserView,
    LogoutView,
)

urlpatterns = [

    # Register
    path(
        "register/",
        RegisterView.as_view(),
        name="register",
    ),

    # Login
    path(
        "login/",
        LoginView.as_view(),
        name="login",
    ),

    # Profile
    path(
        "profile/",
        ProfileView.as_view(),
        name="profile",
    ),

    # Current User
    path(
        "me/",
        CurrentUserView.as_view(),
        name="current-user",
    ),

    # Logout
    path(
        "logout/",
        LogoutView.as_view(),
        name="logout",
    ),

]