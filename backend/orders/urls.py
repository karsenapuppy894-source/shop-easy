from django.urls import path

from .views import (
    PlaceOrderView,
    OrderHistoryView,
    OrderDetailView,
    CancelOrderView,
    UpdateOrderStatusView,
)

urlpatterns = [

    # ----------------------------
    # Order History
    # ----------------------------
    path(
        "",
        OrderHistoryView.as_view(),
        name="order-history",
    ),

    # ----------------------------
    # Place Order
    # ----------------------------
    path(
        "place/",
        PlaceOrderView.as_view(),
        name="place-order",
    ),

    # ----------------------------
    # Order Details
    # ----------------------------
    path(
        "<int:pk>/",
        OrderDetailView.as_view(),
        name="order-detail",
    ),

    # ----------------------------
    # Cancel Order
    # ----------------------------
    path(
        "cancel/<int:pk>/",
        CancelOrderView.as_view(),
        name="cancel-order",
    ),

    # ----------------------------
    # Update Order Status
    # ----------------------------
    path(
        "status/<int:pk>/",
        UpdateOrderStatusView.as_view(),
        name="update-order-status",
    ),

]