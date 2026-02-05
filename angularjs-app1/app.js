var app = angular.module("myApp", []);

app.controller("MainController", function ($scope, UserService) {

    // GET data from service
    $scope.name = UserService.getName();

    $scope.message = "Welcome to AngularJS";

    // WHEN input changes
    $scope.updateName = function () {
        UserService.setName($scope.name);
    };

    // RESET using service
    $scope.reset = function () {
        UserService.resetName();
        $scope.name = UserService.getName();
    };

    // COUNTER stays as it is (no service yet)
    $scope.counter = 0;

    $scope.increment = function () {
        $scope.counter++;
    };

    $scope.decrement = function () {
        if ($scope.counter > 0) {
            $scope.counter--;
        }
    };

    $scope.resetN = function () {
        $scope.counter = 0;
    };
});
