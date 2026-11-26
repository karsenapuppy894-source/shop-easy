from rest_framework import serializers
from .models import Category, Product


# -----------------------------
# Category Serializer
# -----------------------------
class CategorySerializer(serializers.ModelSerializer):

    class Meta:
        model = Category
        fields = [
            "id",
            "name",
            "description",
            "created_at",
        ]


# -----------------------------
# Product Serializer
# -----------------------------
class ProductSerializer(serializers.ModelSerializer):

    category = CategorySerializer(read_only=True)

    category_id = serializers.PrimaryKeyRelatedField(
        queryset=Category.objects.all(),
        source="category",
        write_only=True
    )

    class Meta:
        model = Product

        fields = [
            "id",
            "category",
            "category_id",
            "name",
            "description",
            "price",
            "stock",
            "image",
            "featured",
            "is_available",
            "created_at",
            "updated_at",
        ]

        read_only_fields = (
            "created_at",
            "updated_at",
        )


# -----------------------------
# Product Create Serializer
# -----------------------------
class ProductCreateSerializer(serializers.ModelSerializer):

    category_id = serializers.PrimaryKeyRelatedField(
        queryset=Category.objects.all(),
        source="category"
    )

    class Meta:
        model = Product

        fields = [
            "category_id",
            "name",
            "description",
            "price",
            "stock",
            "image",
            "featured",
            "is_available",
        ]

# -----------------------------
# Product Update Serializer
# -----------------------------
class ProductUpdateSerializer(serializers.ModelSerializer):

    category_id = serializers.PrimaryKeyRelatedField(
        queryset=Category.objects.all(),
        source="category"
    )

    class Meta:
        model = Product

        fields = [
            "category_id",
            "name",
            "description",
            "price",
            "stock",
            "image",
            "featured",
            "is_available",
        ]