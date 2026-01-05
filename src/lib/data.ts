export type Book = {
  id: string;
  title: string;
  author: string;
  coverImage: string;
  content: string;
};

export type Category = {
  id: string;
  name: string;
  books: Book[];
};

const loremIpsum =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor, dignissim sit amet, adipiscing nec, ultricies sed, dolor. Cras elementum ultrices diam. Maecenas ligula massa, varius a, semper congue, euismod non, mi. Proin porttitor, orci nec nonummy molestie, enim est eleifend mi, non fermentum diam nisl sit amet erat. Duis semper. Duis arcu massa, scelerisque vitae, consequat in, pretium a, enim. Pellentesque congue. Ut in risus volutpat libero pharetra tempor. Cras vestibulum bibendum augue. Praesent egestas leo in pede. Praesent blandit odio eu enim. Pellentesque sed dui ut augue blandit sodales. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; Aliquam nibh. Mauris ac mauris sed pede pellentesque fermentum. Maecenas adipiscing ante non diam. Nulla quis sem at nibh elementum imperdiet. Duis sagittis ipsum. Praesent mauris. Fusce nec tellus sed augue semper porta. Mauris massa. Vestibulum lacinia arcu eget nulla. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur sodales ligula in libero. Sed dignissim lacinia nunc.';

const generateBooks = (categoryId: string, bookDetails: { title: string; author: string; coverImage: string }[]) => {
    return bookDetails.map((detail, index) => ({
        ...detail,
        id: `${categoryId}-book-${index + 1}`,
        content: `# ${detail.title}\n\nBy ${detail.author}\n\n### Chapter 1\n\n${loremIpsum}\n\n### Chapter 2\n\n${loremIpsum}\n\n### Chapter 3\n\n${loremIpsum}`
    }));
};

export const categories: Category[] = [
  {
    id: 'c-programming',
    name: 'C Programming',
    books: generateBooks('c-prog', [
        { title: 'The C Programming Language', author: 'Brian W. Kernighan', coverImage: 'c-book-1' },
        { title: 'C Programming: A Modern Approach', author: 'K. N. King', coverImage: 'c-book-2' },
        { title: 'Head First C', author: 'David Griffiths', coverImage: 'c-book-1' },
        { title: 'C in a Nutshell', author: 'Peter Prinz', coverImage: 'c-book-2' },
        { title: 'Let Us C', author: 'Yashavant Kanetkar', coverImage: 'c-book-1' },
        { title: 'Programming in ANSI C', author: 'E. Balagurusamy', coverImage: 'c-book-2' },
        { title: 'C Primer Plus', author: 'Stephen Prata', coverImage: 'c-book-1' },
        { title: 'Expert C Programming', author: 'Peter van der Linden', coverImage: 'c-book-2' },
        { title: '21st Century C', author: 'Ben Klemens', coverImage: 'c-book-1' },
        { title: 'Practical C Programming', author: 'Steve Oualline', coverImage: 'c-book-2' },
    ]),
  },
  {
    id: 'java-programming',
    name: 'Java Programming',
    books: generateBooks('java-prog', [
        { title: 'Effective Java', author: 'Joshua Bloch', coverImage: 'java-book-1' },
        { title: 'Head First Java', author: 'Kathy Sierra', coverImage: 'java-book-2' },
        { title: 'Java: The Complete Reference', author: 'Herbert Schildt', coverImage: 'java-book-1' },
        { title: 'Core Java Volume I', author: 'Cay S. Horstmann', coverImage: 'java-book-2' },
        { title: 'Thinking in Java', author: 'Bruce Eckel', coverImage: 'java-book-1' },
        { title: 'Java Concurrency in Practice', author: 'Brian Goetz', coverImage: 'java-book-2' },
        { title: 'Spring in Action', author: 'Craig Walls', coverImage: 'java-book-1' },
        { title: 'OCP Oracle Certified Professional Java SE 11 Programmer', author: 'Jeanne Boyarsky', coverImage: 'java-book-2' },
        { title: 'Clean Code', author: 'Robert C. Martin', coverImage: 'java-book-1' },
        { title: 'The Java Language Specification', author: 'James Gosling', coverImage: 'java-book-2' },
    ]),
  },
  {
    id: 'python-programming',
    name: 'Python Programming',
    books: generateBooks('python-prog', [
        { title: 'Automate the Boring Stuff with Python', author: 'Al Sweigart', coverImage: 'python-book-1' },
        { title: 'Fluent Python', author: 'Luciano Ramalho', coverImage: 'python-book-2' },
        { title: 'Python Crash Course', author: 'Eric Matthes', coverImage: 'python-book-1' },
        { title: 'Learning Python', author: 'Mark Lutz', coverImage: 'python-book-2' },
        { title: 'Effective Python', author: 'Brett Slatkin', coverImage: 'python-book-1' },
        { title: 'Python for Data Analysis', author: 'Wes McKinney', coverImage: 'python-book-2' },
        { title: 'Programming Python', author: 'Mark Lutz', coverImage: 'python-book-1' },
        { title: 'Python Cookbook', author: 'David Beazley', coverImage: 'python-book-2' },
        { title: 'Introduction to Machine Learning with Python', author: 'Andreas C. Müller', coverImage: 'python-book-1' },
        { title: 'Test-Driven Development with Python', author: 'Harry J.W. Percival', coverImage: 'python-book-2' },
    ]),
  },
  {
    id: 'data-structures',
    name: 'Data Structures & Algorithms',
    books: generateBooks('dsa', [
        { title: 'Introduction to Algorithms', author: 'Thomas H. Cormen', coverImage: 'dsa-book-1' },
        { title: 'Grokking Algorithms', author: 'Aditya Bhargava', coverImage: 'dsa-book-2' },
        { title: 'The Algorithm Design Manual', author: 'Steven S. Skiena', coverImage: 'dsa-book-1' },
        { title: 'Data Structures and Algorithms in Java', author: 'Robert Lafore', coverImage: 'dsa-book-2' },
        { title: 'Cracking the Coding Interview', author: 'Gayle Laakmann McDowell', coverImage: 'dsa-book-1' },
        { title: 'Algorithms', author: 'Robert Sedgewick', coverImage: 'dsa-book-2' },
        { title: 'Data Structures and Algorithms Made Easy', author: 'Narasimha Karumanchi', coverImage: 'dsa-book-1' },
        { title: 'Advanced Data Structures', author: 'Peter Brass', coverImage: 'dsa-book-2' },
        { title: 'A Common-Sense Guide to Data Structures and Algorithms', author: 'Jay Wengrow', coverImage: 'dsa-book-1' },
        { title: 'Algorithms Unlocked', author: 'Thomas H. Cormen', coverImage: 'dsa-book-2' },
    ]),
  },
  {
    id: 'dbms',
    name: 'DBMS',
    books: generateBooks('dbms', [
        { title: 'Database System Concepts', author: 'Abraham Silberschatz', coverImage: 'dbms-book-1' },
        { title: 'SQL in 10 Minutes', author: 'Ben Forta', coverImage: 'dbms-book-2' },
        { title: 'Fundamentals of Database Systems', author: 'Ramez Elmasri', coverImage: 'dbms-book-1' },
        { title: 'Database Management Systems', author: 'Raghu Ramakrishnan', coverImage: 'dbms-book-2' },
        { title: 'SQL Queries for Mere Mortals', author: 'John L. Viescas', coverImage: 'dbms-book-1' },
        { title: 'Designing Data-Intensive Applications', author: 'Martin Kleppmann', coverImage: 'dbms-book-2' },
        { title: 'NoSQL Distilled', author: 'Pramod J. Sadalage', coverImage: 'dbms-book-1' },
        { title: 'Learning SQL', author: 'Alan Beaulieu', coverImage: 'dbms-book-2' },
        { title: 'MongoDB: The Definitive Guide', author: 'Kristina Chodorow', coverImage: 'dbms-book-1' },
        { title: 'Seven Databases in Seven Weeks', author: 'Luc Perkins', coverImage: 'dbms-book-2' },
    ]),
  },
  {
    id: 'web-programming',
    name: 'Web Programming',
    books: generateBooks('web-prog', [
        { title: 'Eloquent JavaScript', author: 'Marijn Haverbeke', coverImage: 'web-book-1' },
        { title: 'HTML and CSS: Design and Build Websites', author: 'Jon Duckett', coverImage: 'web-book-2' },
        { title: 'Learning Web Design', author: 'Jennifer Robbins', coverImage: 'web-book-1' },
        { title: 'You Don\'t Know JS Yet', author: 'Kyle Simpson', coverImage: 'web-book-2' },
        { title: 'CSS Secrets', author: 'Lea Verou', coverImage: 'web-book-1' },
        { title: 'Fullstack React', author: 'Accomazzo, et al.', coverImage: 'web-book-2' },
        { title: 'Node.js Design Patterns', author: 'Mario Casciaro', coverImage: 'web-book-1' },
        { title: 'Don\'t Make Me Think, Revisited', author: 'Steve Krug', coverImage: 'web-book-2' },
        { title: 'The Road to React', author: 'Robin Wieruch', coverImage: 'web-book-1' },
        { title: 'PHP and MySQL Web Development', author: 'Luke Welling', coverImage: 'web-book-2' },
    ]),
  },
];

export const popularSearches = [
    "Java basics", "C pointer tutorial", "Python data science", "SQL joins", "React hooks"
];

export const allBooks = categories.flatMap(category => 
  category.books.map(book => ({...book, categoryId: category.id, categoryName: category.name}))
);
