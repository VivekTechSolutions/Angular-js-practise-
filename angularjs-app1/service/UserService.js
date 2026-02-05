app.service("UserService", function () {


    // PRIVATE DATA
    var name = "Vivek";

    // GET name
    this.getName = function () {
        return name;
    };

    // SET name
    this.setName = function (newName) {
        name = newName;
    };

    // RESET name
    this.resetName = function () {
        name = "";
    };

})
