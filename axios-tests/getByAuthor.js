// Task 12: Search by author using async/await with Axios
const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';
const AUTHOR = 'J.K. Rowling'; // Example author

async function getBooksByAuthor() {
    try {
        console.log(`Searching for books by author: ${AUTHOR}...\n`);

        const response = await axios.get(`${BASE_URL}/books/author/${encodeURIComponent(AUTHOR)}`);

        console.log('Status:', response.status);
        console.log('Books by Author:');
        console.log(JSON.stringify(response.data, null, 2));

    } catch (error) {
        if (error.response) {
            console.error('Error:', error.response.status, error.response.data);
        } else {
            console.error('Error:', error.message);
        }
    }
}

// Execute the function
getBooksByAuthor();
