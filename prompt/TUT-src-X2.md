## Tutorials, exercises and weekly questions

### X2 — Week 2 · Lecture 2 exercise (Library)

#### X2-01
Lecture Exercise – Library Management
Create a B-Method abstract machine named LibraryManagement to model a simple library
management system.
Requirements
1.
Create an abstract machine named LibraryManagement.
2. Create an enumerated set named BOOKS containing a suitable number of books.
3. Create two variables:
o
availableBooks
o
borrowedBooks
4. Define the types of availableBooks and borrowedBooks and specify an invariant to
ensure that:
o
Both variables contain only books from the BOOKS set.
o
A book cannot be both available and borrowed at the same time.
5. Initialize the variables so that initially:
o
All books are available.
o
No books are borrowed.
6. Define the following operations:
a. borrowBook
o
Decide whether a parameter is required.
o
Define the appropriate preconditions.
o
Move the selected book from the available books to the borrowed books.
b. returnBook
o
Decide whether a parameter is required.
o
Define the appropriate preconditions.
o
Move the selected book from the borrowed books to the available books.
c. noOfBooksBorrowed
o
Decide whether a parameter is required.
o
Return the current number of borrowed books.
7. Execute the operations and verify that the state of the machine changes correctly.

#### X2-02
Considerations
When defining each operation, consider:

What parameters are required?

What preconditions should be specified?

What changes should occur to the machine variables after the operation?

How can you ensure that the invariant remains true after every operation?
