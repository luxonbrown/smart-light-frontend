const bcrypt = require("bcryptjs");

const password = "company123";

bcrypt.hash(password, 10).then((hash) => {
    console.log("Hashed Password:");
    console.log(hash);
});