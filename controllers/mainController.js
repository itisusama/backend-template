import { Name } from "../models/Name.js";


export const getData = async (req, res) => {
  try {
    const data = await Name.find(); // Fetch all documents from the collection
    res.status(200).json({
      success: true,
      count: data.length,
      data,
    });
  } catch (error) {
    console.error("❌ Error fetching data:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const addData = async (req, res) => {
  try {
    const { name, message } = req.body;

    const newData = new Name({ name, message });
    await newData.save();

    res.status(201).json({success: true, message: "Data added successfully", data: newData,});
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const updateData = async (req, res) => {
    try {
        
    } catch (error) {
        
    }
}

export const deleteData = async (req, res) => {
    try {
        
    } catch (error) {
        
    }
}