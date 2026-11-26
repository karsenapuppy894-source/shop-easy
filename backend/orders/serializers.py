from rest_framework import serializers

from .models import Order, OrderItem


# -----------------------------------
# Order Item Serializer
# -----------------------------------
class OrderItemSerializer(serializers.ModelSerializer):

    product_name = serializers.CharField(
        source="product.name",
        read_only=True
    )

    product_image = serializers.ImageField(
        source="product.image",
        read_only=True
    )

    class Meta:
        model = OrderItem

        fields = [
            "id",
            "product",
            "product_name",
            "product_image",
            "quantity",
            "price",
            "subtotal",
        ]


# -----------------------------------
# Order Serializer
# -----------------------------------
class OrderSerializer(serializers.ModelSerializer):

    items = OrderItemSerializer(
        many=True,
        read_only=True
    )

    class Meta:
        model = Order

        fields = [
            "id",
            "user",
            "full_name",
            "email",
            "phone",
            "address",
            "city",
            "state",
            "postal_code",
            "total_amount",
            "status",
            "items",
            "created_at",
            "updated_at",
        ]

        read_only_fields = (
            "user",
            "total_amount",
            "status",
            "created_at",
            "updated_at",
        )


# -----------------------------------
# Place Order Serializer
# -----------------------------------
class PlaceOrderSerializer(serializers.ModelSerializer):

    class Meta:
        model = Order

        fields = [
            "full_name",
            "email",
            "phone",
            "address",
            "city",
            "state",
            "postal_code",
        ]


# -----------------------------------
# Update Order Status Serializer
# -----------------------------------
class OrderStatusSerializer(serializers.ModelSerializer):

    class Meta:
        model = Order

        fields = [
            "status",
        ]