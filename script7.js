// Sample Book Data (can be expanded)
const books = [
    { title: "Atomic Habits", author: "James Clear", price: "₹450" },
    { title: "The Alchemist", author: "Paulo Coelho", price: "₹300" },
    { title: "Rich Dad Poor Dad", author: "Robert Kiyosaki", price: "₹350" },
    { title: "Ikigai", author: "Hector Garcia", price: "₹280" },
    { title: "Think and Grow Rich", author: "Napoleon Hill", price: "₹320" }
];

// Function to create a Bootstrap card for each book
function createBookCard(book) {
    return `
        <div class="col-md-4 col-sm-6">
            <div class="card shadow-sm h-100">
                <div class="card-body">
                    <h5 class="card-title">${book.title}</h5>
                    <p class="card-text"><strong>Author:</strong> ${book.author}</p>
                    <p class="card-text text-primary"><strong>Price:</strong> ${book.price}</p>
                    <button class="btn btn-outline-primary w-100">Buy Now</button>
                </div>
            </div>
        </div>
    `;
}

// Render Books Using Loop
function displayBooks() {
    const container = document.getElementById("bookList");
    let output = "";

    for (let i = 0; i < books.length; i++) {
        output += createBookCard(books[i]);
    }

    container.innerHTML = output;
}

// Call the function to display books on page load
displayBooks();
