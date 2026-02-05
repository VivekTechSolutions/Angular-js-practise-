// js/controllers.js
app.controller("ProductController", function($scope, ProductService) {
    $scope.products = [];
    $scope.newProduct = {};

    // Load all products
    $scope.loadProducts = function() {
        ProductService.getProducts().then(function(response) {
            $scope.products = response.data;
        }, function(error) {
            console.error("Error loading products:", error);
        });
    };

    // Add new product
    $scope.addProduct = function() {
        ProductService.addProduct($scope.newProduct).then(function(response) {
            alert("Product added!");
            $scope.newProduct = {};
            $scope.loadProducts();
        }, function(error) {
            console.error("Error adding product:", error);
        });
    };

    // Delete product
    $scope.deleteProduct = function(id) {
        ProductService.deleteProduct(id).then(function(response) {
            alert("Product deleted!");
            $scope.loadProducts();
        }, function(error) {
            console.error("Error deleting product:", error);
        });
    };
});
