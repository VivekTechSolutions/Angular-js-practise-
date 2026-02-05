// app/controllers.js
app.controller("MainController", function ($scope, NameService) {
    // initial value
    $scope.name = NameService.getName();

    // update service when input changes
    $scope.updateName = function () {
        NameService.setName($scope.name);
    };

    // reset using service
    $scope.reset = function () {
        NameService.reset();
        $scope.name = NameService.getName();
    };
});
