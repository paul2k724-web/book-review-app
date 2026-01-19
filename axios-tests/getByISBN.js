// Task 11: Search by ISBN using Promises with Axios
const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';
const ISBN = '9780451524935'; // Example: 1984 by George Orwell

console.log(`Searching for book with ISBN: ${ISBN}...\n`);

axios.get(`${BASE_URL}/books/isbn/${ISBN}`)
    .then(response => {
        console.log('Status:', response.status);
        console.log('Book Details:');
        console.log(JSON.stringify(response.data, null, 2));
    })
    .catch(error => {
        if (error.response) {
            console.error('Error:', error.response.status, error.response.data);
        } else {
            console.error('Error:', error.message);
        }
    });
