from django.db.models import Q

from rest_framework import generics, status
from rest_framework.response import Response

from .models import Category, Product
from .serializers import (
    CategorySerializer,
    ProductSerializer,
    ProductCreateSerializer,
    ProductUpdateSerializer,
)


# -----------------------------------
# Category List API
# -----------------------------------
class CategoryListView(generics.ListAPIView):

    queryset = Category.objects.all().order_by("name")
    serializer_class = CategorySerializer


# -----------------------------------
# Product List API
# Search & Filter Supported
# -----------------------------------
class ProductListView(generics.ListAPIView):

    serializer_class = ProductSerializer

    def get_queryset(self):

        queryset = Product.objects.all().order_by("-created_at")

        search = self.request.GET.get("search")

        category = self.request.GET.get("category")

        featured = self.request.GET.get("featured")

        if search:
            queryset = queryset.filter(
                Q(name__icontains=search) |
                Q(description__icontains=search)
            )

        if category:
            queryset = queryset.filter(category_id=category)

        if featured:
            queryset = queryset.filter(featured=True)

        return queryset


# -----------------------------------
# Product Details
# -----------------------------------
class ProductDetailView(generics.RetrieveAPIView):

    queryset = Product.objects.all()

    serializer_class = ProductSerializer


# -----------------------------------
# Create Product
# -----------------------------------
class ProductCreateView(generics.CreateAPIView):

    queryset = Product.objects.all()

    serializer_class = ProductCreateSerializer


# -----------------------------------
# Update Product
# -----------------------------------
class ProductUpdateView(generics.UpdateAPIView):

    queryset = Product.objects.all()

    serializer_class = ProductUpdateSerializer


# -----------------------------------
# Delete Product
# -----------------------------------
class ProductDeleteView(generics.DestroyAPIView):

    queryset = Product.objects.all()

    serializer_class = ProductSerializer


# -----------------------------------
# Featured Products
# -----------------------------------
class FeaturedProductView(generics.ListAPIView):

    serializer_class = ProductSerializer

    def get_queryset(self):

        return Product.objects.filter(
            featured=True,
            is_available=True
        ).order_by("-created_at")


# -----------------------------------
# Latest Products
# -----------------------------------
class LatestProductView(generics.ListAPIView):

    serializer_class = ProductSerializer

    def get_queryset(self):

        return Product.objects.filter(
            is_available=True
        ).order_by("-created_at")[:8]


# -----------------------------------
# Product Stock Update
# -----------------------------------
class ProductStockUpdateView(generics.UpdateAPIView):

    queryset = Product.objects.all()

    serializer_class = ProductUpdateSerializer

    def patch(self, request, *args, **kwargs):

        product = self.get_object()

        stock = request.data.get("stock")

        if stock is not None:
            product.stock = stock
            product.save()

        return Response(
            {
                "success": True,
                "message": "Stock Updated Successfully"
            },
            status=status.HTTP_200_OK
        )