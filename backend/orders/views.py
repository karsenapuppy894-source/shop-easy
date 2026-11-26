from decimal import Decimal

from django.shortcuts import get_object_or_404

from rest_framework import status
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from cart.models import Cart
from .models import Order, OrderItem
from .serializers import (
    OrderSerializer,
    PlaceOrderSerializer,
    OrderStatusSerializer,
)


# -----------------------------------------
# Place Order (Checkout)
# -----------------------------------------
class PlaceOrderView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        serializer = PlaceOrderSerializer(data=request.data)

        if serializer.is_valid():

            cart = get_object_or_404(
                Cart,
                user=request.user
            )

            if not cart.items.exists():

                return Response(
                    {
                        "success": False,
                        "message": "Your cart is empty."
                    },
                    status=status.HTTP_400_BAD_REQUEST
                )

            order = serializer.save(
                user=request.user
            )

            total = Decimal("0.00")

            for item in cart.items.all():

                subtotal = item.product.price * item.quantity

                OrderItem.objects.create(
                    order=order,
                    product=item.product,
                    quantity=item.quantity,
                    price=item.product.price,
                    subtotal=subtotal
                )

                total += subtotal

            order.total_amount = total
            order.save()

            # Clear Cart
            cart.items.all().delete()

            return Response(
                {
                    "success": True,
                    "message": "Order placed successfully.",
                    "order_id": order.id
                },
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


# -----------------------------------------
# Order History
# -----------------------------------------
class OrderHistoryView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        orders = Order.objects.filter(
            user=request.user
        ).order_by("-created_at")

        serializer = OrderSerializer(
            orders,
            many=True
        )

        return Response(serializer.data)


# -----------------------------------------
# Order Details
# -----------------------------------------
class OrderDetailView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request, pk):

        order = get_object_or_404(
            Order,
            id=pk,
            user=request.user
        )

        serializer = OrderSerializer(order)

        return Response(serializer.data)


# -----------------------------------------
# Cancel Order
# -----------------------------------------
class CancelOrderView(APIView):

    permission_classes = [IsAuthenticated]

    def patch(self, request, pk):

        order = get_object_or_404(
            Order,
            id=pk,
            user=request.user
        )

        if order.status == "Delivered":

            return Response(
                {
                    "success": False,
                    "message": "Delivered orders cannot be cancelled."
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        order.status = "Cancelled"
        order.save()

        return Response(
            {
                "success": True,
                "message": "Order cancelled successfully."
            }
        )


# -----------------------------------------
# Update Order Status (Admin)
# -----------------------------------------
class UpdateOrderStatusView(APIView):

    permission_classes = [IsAuthenticated]

    def patch(self, request, pk):

        order = get_object_or_404(
            Order,
            id=pk
        )

        serializer = OrderStatusSerializer(
            order,
            data=request.data,
            partial=True
        )

        if serializer.is_valid():

            serializer.save()

            return Response(
                {
                    "success": True,
                    "message": "Order status updated."
                }
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )