from django.contrib.auth.models import User

from rest_framework import status
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from rest_framework_simplejwt.tokens import RefreshToken

from .models import UserProfile
from .serializers import (
    RegisterSerializer,
    LoginSerializer,
    UserProfileSerializer,
)


# ----------------------------------
# Register
# ----------------------------------
class RegisterView(APIView):

    def post(self, request):

        print("REQUEST DATA =", request.data)

        serializer = RegisterSerializer(data=request.data)

        if serializer.is_valid():

            serializer.save()

            return Response(
                {
                    "success": True,
                    "message": "User registered successfully."
                },
                status=status.HTTP_201_CREATED
            )

        print("SERIALIZER ERRORS =", serializer.errors)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

# ----------------------------------
# Login
# ----------------------------------
class LoginView(APIView):

    def post(self, request):

        serializer = LoginSerializer(data=request.data)

        if serializer.is_valid():

            user = serializer.validated_data["user"]

            refresh = RefreshToken.for_user(user)

            return Response(
                {
                    "success": True,
                    "message": "Login Successful",

                    "access": str(refresh.access_token),

                    "refresh": str(refresh),

                    "username": user.username,

                    "email": user.email,
                },
                status=status.HTTP_200_OK,
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST,
        )


# ----------------------------------
# User Profile
# ----------------------------------
class ProfileView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        profile = UserProfile.objects.get(user=request.user)

        serializer = UserProfileSerializer(profile)

        return Response(serializer.data)

    def put(self, request):

        profile = UserProfile.objects.get(user=request.user)

        serializer = UserProfileSerializer(
            profile,
            data=request.data,
            partial=True
        )

        if serializer.is_valid():

            serializer.save()

            return Response(
                {
                    "success": True,
                    "message": "Profile Updated",
                    "data": serializer.data
                }
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


# ----------------------------------
# Current Logged User
# ----------------------------------
class CurrentUserView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        return Response(
            {
                "id": request.user.id,
                "username": request.user.username,
                "email": request.user.email,
            }
        )


# ----------------------------------
# Logout
# ----------------------------------
class LogoutView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        try:

            refresh_token = request.data["refresh"]

            token = RefreshToken(refresh_token)

            token.blacklist()

            return Response(
                {
                    "success": True,
                    "message": "Logout Successful"
                }
            )

        except Exception:

            return Response(
                {
                    "success": False,
                    "message": "Invalid Refresh Token"
                },
                status=status.HTTP_400_BAD_REQUEST
            )