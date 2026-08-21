const Medicine = require('../models/medicineModel');

// Create a new medicine
exports.createMedicine = async (req, res) => {
    try {
        const { name, image, category, description, price, quantity, expiryDate, manufacturer } = req.body;
        const newMedicine = new Medicine({ name, image, category, description, price, quantity, expiryDate, manufacturer });
        await newMedicine.save();
        res.status(201).json({ message: 'Medicine created successfully', medicine: newMedicine });
    } catch (error) {
        console.error('Create Medicine Error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

// Get all medicines
exports.getAllMedicines = async (req, res) => {
    try {
        const medicines = await Medicine.find();
        res.status(200).json(medicines);
    } catch (error) {
        console.error('Get All Medicines Error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};
exports.addMedicine = async (req, res) => {
  try {
    console.log(req.body);

    const medicine = await Medicine.create(req.body);

    res.status(201).json(medicine);
  } catch (err) {
    console.log(err);   // IMPORTANT
    res.status(500).json(err);
  }
};



// Update a medicine by ID
exports.updateMedicine = async (req, res) => {
    try {
        const { name, image, category, description, price, quantity, expiryDate, expirationDate, manufacturer } = req.body;
        const updatedMedicine = await Medicine.findByIdAndUpdate(
            req.params.id,
            { name, image, category, description, price, quantity, expiryDate: expiryDate || expirationDate, manufacturer },
            { new: true }
        );
        if (!updatedMedicine) {
            return res.status(404).json({ message: 'Medicine not found' });
        }
        res.status(200).json({ message: 'Medicine updated successfully', medicine: updatedMedicine });
    } catch (error) {
        console.error('Update Medicine Error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

// Delete a medicine by ID
exports.deleteMedicine = async (req, res) => {
    try {
        const deletedMedicine = await Medicine.findByIdAndDelete(req.params.id);
        if (!deletedMedicine) {
            return res.status(404).json({ message: 'Medicine not found' });
        }
        res.status(200).json({ message: 'Medicine deleted successfully' });
    } catch (error) {
        console.error('Delete Medicine Error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};
