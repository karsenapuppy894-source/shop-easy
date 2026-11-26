from rest_framework import serializers

from .models import Cart, CartItem
from products.models import Product


# ---------------------------------
# Cart Item Serializer
# ---------------------------------
class CartItemSerializer(serializers.ModelSerializer):

    product_name = serializers.CharField(
        source="product.name",
        read_only=True
    )

    product_price = serializers.DecimalField(
        source="product.price",
        max_digits=10,
        decimal_places=2,
        read_only=True
    )

    product_image = serializers.ImageField(
        source="product.image",
        read_only=True
    )

    total_price = serializers.SerializerMethodField()

    class Meta:
        model = CartItem

        fields = [
            "id",
            "product",
            "product_name",
            "product_price",
            "product_image",
            "quantity",
            "total_price",
        ]

    def get_total_price(self, obj):
        return obj.total_price


# ---------------------------------
# Cart Serializer
# ---------------------------------
class CartSerializer(serializers.ModelSerializer):

    items = CartItemSerializer(
        many=True,
        read_only=True
    )

    total_price = serializers.SerializerMethodField()

    total_items = serializers.SerializerMethodField()

    class Meta:
        model = Cart

        fields = [
            "id",
            "user",
            "items",
            "total_items",
            "total_price",
            "created_at",
            "updated_at",
        ]

        read_only_fields = (
            "user",
            "created_at",
            "updated_at",
        )

    def get_total_price(self, obj):
        return obj.total_price

    def get_total_items(self, obj):
        return obj.items.count()


# ---------------------------------
# Add To Cart Serializer
# ---------------------------------
class AddToCartSerializer(serializers.Serializer):

    product_id = serializers.IntegerField()

    quantity = serializers.IntegerField(
        min_value=1,
        default=1
    )

    def validate_product_id(self, value):

        if not Product.objects.filter(id=value).exists():
            raise serializers.ValidationError(
                "Product does not exist."
            )

        return value


# ---------------------------------
# Update Quantity Serializer
# ---------------------------------
class UpdateCartItemSerializer(serializers.Serializer):

    quantity = serializers.IntegerField(
        min_value=1
    )