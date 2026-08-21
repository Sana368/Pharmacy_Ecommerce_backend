const express = require("express");
const routes = express.Router();

const userConroller = require("./controller/userController");
const medicineController = require("./controller/medicineController");
const categoryController = require("./controller/categoryController");

// User Routes
routes.post("/register", userConroller.register);
routes.post("/login", userConroller.login);
routes.get("/getAllUsers", userConroller.getAllUsers);
routes.delete("/deleteUser/:id", userConroller.deleteUser);

// Medicine Routes
routes.post("/createMedicine", medicineController.createMedicine);
routes.get("/getAllMedicines", medicineController.getAllMedicines);
routes.put("/updateMedicine/:id", medicineController.updateMedicine);
routes.delete("/deleteMedicine/:id", medicineController.deleteMedicine);
routes.post("/addMedicine", medicineController.addMedicine);
routes.post("/addCategory", categoryController.addCategory);
routes.post("/createCategory", categoryController.addCategory);

routes.get("/allCategories", categoryController.getCategories);
routes.get("/getAllCategories", categoryController.getCategories);

routes.put("/updateCategory/:id", categoryController.updateCategory);

routes.delete("/deleteCategory/:id", categoryController.deleteCategory);


module.exports = routes;