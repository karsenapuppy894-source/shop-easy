from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
from django.conf import settings

from orders.models import Order

from .services import create_razorpay_order


class CreatePaymentView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request, pk):

        try:

            order = Order.objects.get(
                id=pk,
                user=request.user
            )

        except Order.DoesNotExist:

            return Response(
                {
                    "success": False,
                    "message": "Order not found."
                },
                status=status.HTTP_404_NOT_FOUND
            )

        payment = create_razorpay_order(
            order.total_amount
        )

        return Response(
    {
        "success": True,
        "order_id": payment["id"],
        "amount": payment["amount"],
        "currency": payment["currency"],
        "key": settings.RAZORPAY_KEY_ID,
    }
)


class PaymentSuccessView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        return Response(
            {
                "success": True,
                "message": "Payment Successful"
            }
        )