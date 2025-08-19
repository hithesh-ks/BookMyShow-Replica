import React, { useState } from 'react';

const LocationDropdown = ({ onSelect }) => {
    const [selectedLocation, setSelectedLocation] = useState('');

    const locations = ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Mysuru'];

    const handleChange = (e) => {
        const location = e.target.value;
        setSelectedLocation(location);
        onSelect(location);
    };

    return (
        <select value={selectedLocation} onChange={handleChange}>
            <option value="">Select Location</option>
            {locations.map((loc, index) => (
                <option key={index} value={loc}>{loc}</option>
            ))}
        </select>
    );
};

export default LocationDropdown;
