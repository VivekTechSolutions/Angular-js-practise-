app.controller('ProductController', ['$scope', '$http', function($scope, $http) {

    $scope.products = [];

    // Load products from JSON
    $http.get('data/products.json').then(function(response) {
        $scope.products = response.data;
    }, function(error) {
        console.error('Error loading products:', error);
    });

    // Add a new product
    $scope.addProduct = function() {
        if ($scope.productName && $scope.productDesc && $scope.productPrice && $scope.productQty) {
            // Generate new ID
            var newId = $scope.products.length ? Math.max(...$scope.products.map(p => p.id)) + 1 : 1;
            $scope.products.push({
                id: newId,
                name: $scope.productName,
                description: $scope.productDesc,
                price: $scope.productPrice,
                quantity: $scope.productQty
            });

            // Clear input fields
            $scope.productName = '';
            $scope.productDesc = '';
            $scope.productPrice = '';
            $scope.productQty = '';
        }
    };

    // Update a product (called when input changes)
    $scope.updateProduct = function(product) {
        console.log('Updated product:', product);
        // In future, you can call $http.put('/api/products/' + product.id, product)
    };

    // Delete a product
    $scope.deleteProduct = function(id) {
        $scope.products = $scope.products.filter(p => p.id !== id);
        // In future, you can call $http.delete('/api/products/' + id)
    };

}]);
