// services/nameservice.js
app.service("NameService", function () {
    var name = "";

    this.setName = function (newName) {
        name = newName;
    };

    this.getName = function () {
        return name;
    };

    this.reset = function () {
        name = "";
    };
});
