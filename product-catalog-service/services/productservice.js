// js/services.js
app.service("ProductService", function($http) {
    
    var apiUrl = "https://fakestoreapi.com/products";

    // GET all products
    this.getProducts = function() {
        return $http.get(apiUrl);
    };

    // ADD a product (fake)
    this.addProduct = function(product) {
        return $http.post(apiUrl, product);
    };

    // DELETE product by ID (fake)
    this.deleteProduct = function(id) {
        return $http.delete(apiUrl + "/" + id);
    };
});
