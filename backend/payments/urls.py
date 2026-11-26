from django.urls import path

from .views import (
    CreatePaymentView,
    PaymentSuccessView,
)

urlpatterns = [

    path(
        "create/<int:pk>/",
        CreatePaymentView.as_view(),
        name="create-payment"
    ),

    path(
        "success/",
        PaymentSuccessView.as_view(),
        name="payment-success"
    ),

]