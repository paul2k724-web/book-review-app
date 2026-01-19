// Task 10: Get all books using async/await with Axios
const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';

async function getAllBooks() {
    try {
        console.log('Fetching all books...\n');

        const response = await axios.get(`${BASE_URL}/books`);

        console.log('Status:', response.status);
        console.log('All Books:');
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
getAllBooks();
