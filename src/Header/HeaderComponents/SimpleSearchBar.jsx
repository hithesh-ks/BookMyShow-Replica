import React, { useState } from 'react';

const SimpleSearchBar = () => {
    const [query, setQuery] = useState('');

    const handleSearch = () => {

    };

    return (
        <div>
            <button onClick={handleSearch}>Search</button>
            <input
                type="text"
                placeholder="Search Movies, Events, Plays, Sports and Activities"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />

        </div>
    );
};

export default SimpleSearchBar;
