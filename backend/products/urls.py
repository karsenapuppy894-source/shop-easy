from django.urls import path

from .views import (
    CategoryListView,
    ProductListView,
    ProductDetailView,
    ProductCreateView,
    ProductUpdateView,
    ProductDeleteView,
    FeaturedProductView,
    LatestProductView,
    ProductStockUpdateView,
)

urlpatterns = [

    # -------------------------
    # Categories
    # -------------------------
    path(
        "categories/",
        CategoryListView.as_view(),
        name="category-list",
    ),

    # -------------------------
    # Products
    # -------------------------
    path(
        "",
        ProductListView.as_view(),
        name="product-list",
    ),

    path(
        "<int:pk>/",
        ProductDetailView.as_view(),
        name="product-detail",
    ),

    path(
        "create/",
        ProductCreateView.as_view(),
        name="product-create",
    ),

    path(
        "update/<int:pk>/",
        ProductUpdateView.as_view(),
        name="product-update",
    ),

    path(
        "delete/<int:pk>/",
        ProductDeleteView.as_view(),
        name="product-delete",
    ),

    # -------------------------
    # Featured Products
    # -------------------------
    path(
        "featured/",
        FeaturedProductView.as_view(),
        name="featured-products",
    ),

    # -------------------------
    # Latest Products
    # -------------------------
    path(
        "latest/",
        LatestProductView.as_view(),
        name="latest-products",
    ),

    # -------------------------
    # Stock Update
    # -------------------------
    path(
        "stock/<int:pk>/",
        ProductStockUpdateView.as_view(),
        name="stock-update",
    ),

]