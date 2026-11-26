from django.shortcuts import get_object_or_404

from rest_framework import status
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from .models import Cart, CartItem
from .serializers import (
    CartSerializer,
    AddToCartSerializer,
    UpdateCartItemSerializer,
)

from products.models import Product


# ---------------------------------
# View Cart
# ---------------------------------
class CartView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        cart, created = Cart.objects.get_or_create(
            user=request.user
        )

        serializer = CartSerializer(cart)

        return Response(serializer.data)


# ---------------------------------
# Add To Cart
# ---------------------------------
class AddToCartView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        serializer = AddToCartSerializer(data=request.data)

        if serializer.is_valid():

            cart, created = Cart.objects.get_or_create(
                user=request.user
            )

            product = get_object_or_404(
                Product,
                id=serializer.validated_data["product_id"]
            )

            quantity = serializer.validated_data["quantity"]

            cart_item, created = CartItem.objects.get_or_create(
                cart=cart,
                product=product
            )

            if not created:
                cart_item.quantity += quantity
            else:
                cart_item.quantity = quantity

            cart_item.save()

            return Response(
                {
                    "success": True,
                    "message": "Product added to cart."
                },
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


# ---------------------------------
# Update Cart Quantity
# ---------------------------------
class UpdateCartItemView(APIView):

    permission_classes = [IsAuthenticated]

    def patch(self, request, pk):

        serializer = UpdateCartItemSerializer(
            data=request.data
        )

        if serializer.is_valid():

            cart = get_object_or_404(
                Cart,
                user=request.user
            )

            cart_item = get_object_or_404(
                CartItem,
                id=pk,
                cart=cart
            )

            cart_item.quantity = serializer.validated_data["quantity"]

            cart_item.save()

            return Response(
                {
                    "success": True,
                    "message": "Quantity updated."
                }
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


# ---------------------------------
# Remove Cart Item
# ---------------------------------
class RemoveCartItemView(APIView):

    permission_classes = [IsAuthenticated]

    def delete(self, request, pk):

        cart = get_object_or_404(
            Cart,
            user=request.user
        )

        cart_item = get_object_or_404(
            CartItem,
            id=pk,
            cart=cart
        )

        cart_item.delete()

        return Response(
            {
                "success": True,
                "message": "Item removed from cart."
            }
        )


# ---------------------------------
# Clear Cart
# ---------------------------------
class ClearCartView(APIView):

    permission_classes = [IsAuthenticated]

    def delete(self, request):

        cart = get_object_or_404(
            Cart,
            user=request.user
        )

        cart.items.all().delete()

        return Response(
            {
                "success": True,
                "message": "Cart cleared successfully."
            }
        )