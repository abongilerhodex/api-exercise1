// TODO: Use fetch() with .then() to get all books and log them to the console
const apiUrl =  'https://matthew-dean-brown.github.io/lifechoices_api/'

// TODO: Store the API's base URL in a constant
fetch('https://matthew-dean-brown.github.io/lifechoices_api/')
   .then(res => res.json())
   .then(data => console.log(data.books))
   .catch(error => console.error('fetch error: ',error))

// TODO: Rewrite the same request as an async function using async/await
async function getBooks() {
  const response = await fetch('https://matthew-dean-brown.github.io/lifechoices_api/');
  const allbooks = await response.json();
  console.log('books: ',allbooks.books );
}
getBooks();

// TODO: Fetch a single book by its id and log its title and year using a template literal
async function getBookById(id) {
// TODO: Wrap your requests in try...catch and log a friendly error message
  try {
    const response = await fetch(`${apiUrl}/books/${id}`);

    if (!response.ok) {
      throw new Error(`Book with ID ${id} not found (Status: ${response.status})`);
    }
    
    const book = await response.json();
    
    console.log(`"${book.title}" was published in ${book.year}.`);
  } catch (error) {
    
    console.error(`Oops! Something went wrong#${id}: ${error.message}`);
  }
}
getBookById(999); 
getBookById(1); 
// TODO: Fetch authors and members at the same time using Promise.all()
async function getAuthorsAndMembers() {
  try {

    const [authorsResponse, membersResponse] = await Promise.all([
      fetch(`${apiUrl}/authors`),
      fetch(`${apiUrl}/members`)
    ]);

    if (!authorsResponse.ok || !membersResponse.ok) {
      throw new Error('Failed to fetch authors and members.');
    }

    const [authors, members] = await Promise.all([
      authorsResponse.json(),
      membersResponse.json()
    ]);

    console.log('Authors:', authors);
    console.log('Members:', members);
  } catch (error) {
    console.error('Unable to load library.');
  }
}
getAuthorsAndMembers();


