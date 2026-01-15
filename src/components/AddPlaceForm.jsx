import React, { useState } from 'react';
import { db } from '../firebase'; // Assuming firebase.js is in the parent directory
import { collection, addDoc } from 'firebase/firestore';

const AddPlaceForm = () => {
    const [formData, setFormData] = useState({
        placeName: '',
        imageUrl: '', // New state for Image URL
        category: '',
        description: '',
        latitude: '',
        longitude: '',
        minPrice: '',
        maxPrice: '',
        safetyLevel: '',
        isVerified: false,
    });

    const handleChange = (e) => {
        const { id, value, type, checked } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [id]: type === 'checkbox' ? checked : value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log("handleSubmit called!");

        // Basic validation (added imageUrl to validation)
        if (
            !formData.placeName ||
            !formData.imageUrl || // Validate Image URL
            !formData.category ||
            !formData.description ||
            !formData.latitude ||
            !formData.longitude ||
            !formData.minPrice ||
            !formData.maxPrice ||
            !formData.safetyLevel
        ) {
            alert('Please fill in all required fields.');
            return;
        }

        console.log("Validation passed. Attempting to save data...");
        console.log("Firestore DB object:", db);

        try {
            const dataToSave = {
                placeName: formData.placeName,
                imageUrl: formData.imageUrl, // Include Image URL in data to save
                category: formData.category,
                description: formData.description,
                latitude: parseFloat(formData.latitude),
                longitude: parseFloat(formData.longitude),
                minPrice: parseFloat(formData.minPrice),
                maxPrice: parseFloat(formData.maxPrice),
                safetyLevel: formData.safetyLevel,
                isVerified: formData.isVerified,
                createdAt: new Date(),
            };

            console.log("Data to save:", dataToSave);
            console.log("Calling addDoc...");

            const docRef = await addDoc(collection(db, 'places'), dataToSave);
            console.log("addDoc call completed.");

            alert('Success! Place added to Ali.AI Database');
            console.log('Document written with ID: ', docRef.id);

            // Clear form fields (added imageUrl to clear)
            setFormData({
                placeName: '',
                imageUrl: '', // Clear Image URL field
                category: '',
                description: '',
                latitude: '',
                longitude: '',
                minPrice: '',
                maxPrice: '',
                safetyLevel: '',
                isVerified: false,
            });
        } catch (e) {
            console.error('Error adding document: ', e);
            alert('Error adding place. Please check the console for details.');
        }
    };

    return (
        <div className="bg-white p-8 rounded-lg shadow-lg max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-teal-700 mb-6">Add New Place</h2>
            <form onSubmit={handleSubmit}>
                {/* Place Name */}
                <div className="mb-4">
                    <label htmlFor="placeName" className="block text-gray-700 text-sm font-bold mb-2">
                        Place Name
                    </label>
                    <input
                        type="text"
                        id="placeName"
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        placeholder="e.g., Boracay Beach"
                        value={formData.placeName}
                        onChange={handleChange}
                    />
                </div>

                {/* Image URL - NEW FIELD */}
                <div className="mb-4">
                    <label htmlFor="imageUrl" className="block text-gray-700 text-sm font-bold mb-2">
                        Image URL
                    </label>
                    <input
                        type="text"
                        id="imageUrl"
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        placeholder="e.g., https://example.com/image.jpg"
                        value={formData.imageUrl}
                        onChange={handleChange}
                    />
                </div>

                {/* Category */}
                <div className="mb-4">
                    <label htmlFor="category" className="block text-gray-700 text-sm font-bold mb-2">
                        Category
                    </label>
                    <select
                        id="category"
                        className="shadow border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        value={formData.category}
                        onChange={handleChange}
                    >
                        <option value="">Select a category</option>
                        <option value="Food">Food</option>
                        <option value="Transport">Transport</option>
                        <option value="Attraction">Attraction</option>
                        <option value="Police Station">Police Station</option>
                        <option value="Hotel">Hotel</option>
                    </select>
                </div>

                {/* Description */}
                <div className="mb-4">
                    <label htmlFor="description" className="block text-gray-700 text-sm font-bold mb-2">
                        Description
                    </label>
                    <textarea
                        id="description"
                        rows="4"
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        placeholder="A brief description of the place..."
                        value={formData.description}
                        onChange={handleChange}
                    ></textarea>
                </div>

                {/* Coordinates */}
                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2">
                        Coordinates
                    </label>
                    <div className="flex space-x-4">
                        <input
                            type="text"
                            id="latitude"
                            className="shadow appearance-none border rounded w-1/2 py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                            placeholder="Latitude"
                            value={formData.latitude}
                            onChange={handleChange}
                        />
                        <input
                            type="text"
                            id="longitude"
                            className="shadow appearance-none border rounded w-1/2 py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                            placeholder="Longitude"
                            value={formData.longitude}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                {/* Fair Price Range */}
                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2">
                        Fair Price Range (PHP)
                    </label>
                    <div className="flex space-x-4">
                        <input
                            type="number"
                            id="minPrice"
                            className="shadow appearance-none border rounded w-1/2 py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                            placeholder="Min Price"
                            value={formData.minPrice}
                            onChange={handleChange}
                        />
                        <input
                            type="number"
                            id="maxPrice"
                            className="shadow appearance-none border rounded w-1/2 py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                            placeholder="Max Price"
                            value={formData.maxPrice}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                {/* Safety Level */}
                <div className="mb-4">
                    <label htmlFor="safetyLevel" className="block text-gray-700 text-sm font-bold mb-2">
                        Safety Level
                    </label>
                    <select
                        id="safetyLevel"
                        className="shadow border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        value={formData.safetyLevel}
                        onChange={handleChange}
                    >
                        <option value="">Select safety level</option>
                        <option value="Safe">Safe</option>
                        <option value="Caution">Caution</option>
                        <option value="High Risk">High Risk</option>
                    </select>
                </div>

                {/* Verified Badge */}
                <div className="mb-6 flex items-center">
                    <input
                        type="checkbox"
                        id="isVerified"
                        className="mr-2 leading-tight"
                        checked={formData.isVerified}
                        onChange={handleChange}
                    />
                    <label htmlFor="isVerified" className="text-sm text-gray-700 font-bold">
                        Is Verified MSME?
                    </label>
                </div>

                {/* Save Button */}
                <button
                    type="submit"
                    className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 px-4 rounded focus:outline-none focus:shadow-outline transition duration-300"
                >
                    Save to Database
                </button>
            </form>
        </div>
    );
};

export default AddPlaceForm;