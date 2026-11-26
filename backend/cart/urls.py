from django.urls import path

from .views import (
    CartView,
    AddToCartView,
    UpdateCartItemView,
    RemoveCartItemView,
    ClearCartView,
)

urlpatterns = [

    # -----------------------------
    # View Cart
    # -----------------------------
    path(
        "",
        CartView.as_view(),
        name="cart",
    ),

    # -----------------------------
    # Add To Cart
    # -----------------------------
    path(
        "add/",
        AddToCartView.as_view(),
        name="add-to-cart",
    ),

    # -----------------------------
    # Update Cart Item Quantity
    # -----------------------------
    path(
        "update/<int:pk>/",
        UpdateCartItemView.as_view(),
        name="update-cart-item",
    ),

    # -----------------------------
    # Remove Cart Item
    # -----------------------------
    path(
        "remove/<int:pk>/",
        RemoveCartItemView.as_view(),
        name="remove-cart-item",
    ),

    # -----------------------------
    # Clear Cart
    # -----------------------------
    path(
        "clear/",
        ClearCartView.as_view(),
        name="clear-cart",
    ),

]