
export type Book = {
  id: string;
  title: string;
  author: string;
  coverImage: string;
  content: string;
  categoryId: string;
  categoryName: string;
};

export type Category = {
  id: string;
  name: string;
  books: Book[];
};

const chapters: string[] = [
  // Chapter 1: Introduction to The Art of Programming
  `In the grand tapestry of human innovation, few threads are as vibrant and transformative as computer programming. It is a discipline that blends the rigor of mathematical logic with the creative spirit of artistry. To program a computer is to orchestrate a symphony of silent, swift calculations, turning abstract ideas into tangible, interactive realities. This book embarks on a journey into the heart of this modern craft. We will not merely learn a language or a framework; we will explore the mindset, the principles, and the philosophies that underpin elegant, effective, and enduring code. Programming is more than writing instructions; it is a form of problem-solving, a way of thinking, and a medium for creation. Whether you are a novice taking your first steps or a seasoned developer seeking to deepen your understanding, our goal is to illuminate the path toward mastery. We will delve into the core concepts that transcend any single technology: abstraction, modularity, clarity, and efficiency. Through carefully chosen examples and thought-provoking exercises, you will learn to see code not just as a functional tool, but as a medium for expressing complex ideas with beauty and precision. The journey begins with a single line of code, but its destination is a profound and empowered understanding of the digital world we inhabit.`,

  // Chapter 2: The Logic of Problem Solving
  `At its core, programming is the art of solving problems. Before a single line of code is written, a programmer must first become a detective, a strategist, and an architect. This chapter is dedicated to the most crucial and often overlooked phase of development: the deconstruction and analysis of a problem. We will explore structured thinking techniques, such as breaking down large, complex challenges into smaller, manageable sub-problems. You will learn to wield the power of algorithms—the step-by-step recipes that guide a computer to a solution. We will cover fundamental algorithmic strategies like 'divide and conquer,' 'greedy algorithms,' and the basics of recursion. Furthermore, we will introduce pseudocode and flowcharts, essential tools for sketching out logic without getting bogged down in the syntactical details of a specific programming language. This process of abstraction allows us to focus purely on the logic, ensuring our plan is sound before we commit to implementation. By mastering the art of problem decomposition and algorithmic thinking, you will build a robust foundation that makes the subsequent coding process faster, more efficient, and less prone to error. A well-defined blueprint is the key to building a magnificent structure; in programming, a well-defined logical plan is the key to creating brilliant software.`,

  // Chapter 3: The Language of Machines
  `Once a logical blueprint is in place, the programmer's next task is to translate that plan into a language the computer can understand. This chapter introduces the fundamental building blocks of programming languages. We will explore variables, the containers for data that give our programs memory. You'll learn about different data types—integers, floating-point numbers, strings, and booleans—and understand why distinguishing between them is crucial for writing accurate and efficient code. We will then move on to control structures, the statements that allow us to direct the flow of execution. You will master conditional logic with 'if-else' statements, enabling your program to make decisions, and you will learn to handle repetitive tasks with elegance using loops, such as 'for' and 'while'. Finally, we will introduce the concept of functions, reusable blocks of code that perform a specific task. Functions are the cornerstone of modular, organized, and maintainable software. By encapsulating logic within functions, we can build complex systems from simple, testable parts. This chapter provides the grammatical rules and vocabulary for our new language, empowering you to write your first simple, yet complete, programs and take your first concrete steps from abstract logic to a running application.`,

  // Chapter 4: Data Structures
  `Data is the lifeblood of any significant computer program, and how we organize that data is paramount to the program's performance, scalability, and clarity. In this chapter, we venture into the world of data structures. These are not merely collections of data, but specialized formats for organizing, processing, retrieving, and storing data to suit specific purposes. We begin with the most fundamental linear structures: arrays and linked lists. You will understand their respective strengths and weaknesses, learning when to use a contiguous block of memory versus a chain of interconnected nodes. From there, we will explore more complex structures. Stacks and queues, with their Last-In-First-Out (LIFO) and First-In-First-Out (FIFO) behaviors, will be revealed as powerful tools for managing tasks and processing states. We will then ascend to non-linear structures, introducing trees and graphs, which are essential for representing hierarchical relationships and network connections. You will learn the basics of traversing these structures and understand how they form the backbone of everything from file systems to social networks. A deep understanding of data structures is what separates a novice programmer from a true software engineer; it is the key to writing code that is not only correct but also efficient and scalable in the face of complexity.`,

  // Chapter 5: The Philosophy of Clean Code
  `Writing code that works is only the first step. Writing code that is clean, readable, and maintainable is the hallmark of a professional. This chapter delves into the principles of software craftsmanship. We will argue that code is read far more often than it is written, and therefore, its primary audience is not the computer, but other human beings (including your future self). We will explore the importance of meaningful names for variables, functions, and classes, transforming cryptic identifiers into a narrative that tells the story of your program. You will learn the art of writing concise, single-purpose functions and the importance of keeping them small and focused. We'll discuss the value of comments—not as a crutch for bad code, but as a tool for explaining the 'why' behind complex decisions. We will also cover principles of formatting and style, understanding how consistent indentation and structure can dramatically improve readability. This philosophy, often called 'Clean Code,' is about taking pride in your work and recognizing that a well-crafted piece of software is a valuable, long-lasting asset. It is a discipline that requires practice and attention to detail, but the reward is software that is easier to debug, extend, and understand, ultimately leading to more robust and reliable systems.`,
  
  // Chapter 6: Advanced C Concepts
  `Delving deeper into the C language reveals its true power and versatility. This chapter focuses on advanced concepts that are critical for systems programming and performance-critical applications. We will master pointers, exploring pointer arithmetic, function pointers, and multi-level pointers to manipulate memory directly and efficiently. Understanding memory management is another key topic; we'll cover dynamic memory allocation with malloc(), calloc(), realloc(), and free(), learning how to manage the heap to build flexible data structures. We will also explore the preprocessor, file I/O operations for reading from and writing to files, and bitwise operations, which are essential for low-level hardware interaction. These advanced topics are what give C its reputation as a powerful language for operating systems, embedded systems, and high-performance computing.`,

  // Chapter 7: Java's Object-Oriented Paradigm
  `Java's popularity stems from its robust implementation of the Object-Oriented Programming (OOP) paradigm. This chapter is a deep dive into the four pillars of OOP: Encapsulation, Inheritance, Polymorphism, and Abstraction. We will learn how to design classes and create objects, encapsulating data and behavior into tidy, reusable blueprints. You will understand how inheritance allows you to create new classes that reuse, extend, and modify the behavior of existing classes, fostering a hierarchical classification. We'll explore polymorphism, the ability of an object to take on many forms, through method overriding and overloading. Finally, we'll cover abstract classes and interfaces, which allow you to define contracts for a group of related classes. Mastering OOP in Java is essential for building scalable, maintainable, and large-scale enterprise applications.`,

  // Chapter 8: Python for Data Science
  `Python has become the de-facto language for data science, and this chapter will show you why. We will explore the powerful libraries that make up the Python data science ecosystem. We'll start with NumPy for efficient numerical computation and array manipulation. Then, we'll dive into Pandas, the essential tool for data manipulation and analysis, learning how to work with its powerful DataFrame objects to clean, transform, merge, and reshape data. We will also introduce Matplotlib and Seaborn for data visualization, creating insightful plots and charts to uncover patterns in your data. This chapter provides a practical, hands-on introduction to using Python for the entire data analysis workflow, from data cleaning and processing to analysis and visualization, equipping you with the skills to turn raw data into actionable insights.`,
  
  // Chapter 9: Database Design and SQL
  `In a data-driven world, understanding databases is a non-negotiable skill. This chapter covers the fundamentals of database design and the Structured Query Language (SQL). We will start with the relational model, learning about entities, attributes, and relationships. You'll learn how to design a normalized database schema to reduce redundancy and improve data integrity using concepts like primary keys and foreign keys. The second half of the chapter is a practical guide to SQL. We will cover everything from basic SELECT statements to filter and sort data, to more advanced concepts like JOINs for combining data from multiple tables, aggregate functions for summarizing data, and subqueries. You will learn how to create, update, and delete data, giving you full control over the information stored in your relational database.`,

  // Chapter 10: Building Web Applications
  `This chapter demystifies the process of building modern web applications. We will explore the fundamental technologies that power the web: HTML for structuring content, CSS for styling and layout, and JavaScript for interactivity. You will learn how these three languages work together in the browser to create rich user experiences. We will then move to the server-side, introducing the concepts of client-server architecture, HTTP requests and responses, and REST APIs. We'll explore a modern web framework like Express.js (for Node.js) or Django (for Python) to understand how to handle routing, process data from forms, and interact with a database. By the end of this chapter, you will understand the full stack of web development and be able to build a simple, data-driven web application from scratch.`,
];

const generateUniqueContent = (title: string, author: string, chapterIndexes: number[]): string => {
  let content = `# ${title}\n\nBy ${author}\n\n`;
  chapterIndexes.forEach((chapIdx, i) => {
    content += `## Chapter ${i + 1}\n\n${chapters[chapIdx % chapters.length]}\n\n`;
  });
  return content;
};

const bookData: Omit<Category, 'books'> & { books: Omit<Book, 'id' | 'categoryId' | 'categoryName'>[] }[] = [
  {
    id: 'c-programming',
    name: 'C Programming',
    books: [
        { title: 'Programming in ANSI C', author: 'E. Balagurusamy', coverImage: 'c-book-1', content: generateUniqueContent('Programming in ANSI C', 'E. Balagurusamy', [0, 1, 5]) },
        { title: 'Let Us C', author: 'Yashavant Kanetkar', coverImage: 'c-book-2', content: generateUniqueContent('Let Us C', 'Yashavant Kanetkar', [1, 2, 5]) },
        { title: 'The C Programming Language', author: 'Brian W. Kernighan & Dennis M. Ritchie', coverImage: 'c-book-3', content: generateUniqueContent('The C Programming Language', 'Brian W. Kernighan & Dennis M. Ritchie', [0, 5, 2]) },
        { title: 'Computer Fundamentals and Programming in C', author: 'Reema Thareja', coverImage: 'c-book-4', content: generateUniqueContent('Computer Fundamentals and Programming in C', 'Reema Thareja', [0, 1, 2]) },
        { title: 'C in Depth', author: 'Deepali Srivastava & S. K. Srivastava', coverImage: 'c-book-5', content: generateUniqueContent('C in Depth', 'Deepali Srivastava & S. K. Srivastava', [5, 3, 4]) },
        { title: 'C: The Complete Reference', author: 'Herbert Schildt', coverImage: 'dbms-book-4', content: generateUniqueContent('C: The Complete Reference', 'Herbert Schildt', [0, 1, 2, 3, 4, 5]) },
        { title: 'Head First C', author: 'David Griffiths & Dawn Griffiths', coverImage: 'c-book-2', content: generateUniqueContent('Head First C', 'David Griffiths & Dawn Griffiths', [1, 2, 0]) },
        { title: 'Programming with C (Schaum\'s Outlines)', author: 'Byron Gottfried', coverImage: 'c-book-3', content: generateUniqueContent('Programming with C (Schaum\'s Outlines)', 'Byron Gottfried', [0, 2, 3]) },
        { title: 'C Programming: A Modern Approach', author: 'K. N. King', coverImage: 'c-book-4', content: generateUniqueContent('C Programming: A Modern Approach', 'K. N. King', [5, 1, 4]) },
        { title: 'Programming in C', author: 'Stephen G. Kochan', coverImage: 'c-book-5', content: generateUniqueContent('Programming in C', 'Stephen G. Kochan', [0, 1, 2]) },
    ],
  },
  {
    id: 'java-programming',
    name: 'Java Programming',
    books: [
        { title: 'Effective Java', author: 'Joshua Bloch', coverImage: 'java-book-1', content: generateUniqueContent('Effective Java', 'Joshua Bloch', [6, 4, 2]) },
        { title: 'Head First Java', author: 'Kathy Sierra & Bert Bates', coverImage: 'java-book-2', content: generateUniqueContent('Head First Java', 'Kathy Sierra & Bert Bates', [1, 6, 0]) },
        { title: 'Java: The Complete Reference', author: 'Herbert Schildt', coverImage: 'java-book-3', content: generateUniqueContent('Java: The Complete Reference', 'Herbert Schildt', [2, 1, 6]) },
        { title: 'Core Java Volume I -- Fundamentals', author: 'Cay S. Horstmann', coverImage: 'java-book-4', content: generateUniqueContent('Core Java Volume I -- Fundamentals', 'Cay S. Horstmann', [3, 6, 1]) },
        { title: 'Thinking in Java', author: 'Bruce Eckel', coverImage: 'java-book-5', content: generateUniqueContent('Thinking in Java', 'Bruce Eckel', [4, 6, 2]) },
        { title: 'Java Concurrency in Practice', author: 'Brian Goetz', coverImage: 'dsa-book-1', content: generateUniqueContent('Java Concurrency in Practice', 'Brian Goetz', [6, 3, 5]) },
        { title: 'Spring in Action', author: 'Craig Walls', coverImage: 'web-book-1', content: generateUniqueContent('Spring in Action', 'Craig Walls', [9, 6, 1]) },
        { title: 'Java Performance: The Definite Guide', author: 'Scott Oaks', coverImage: 'dsa-book-2', content: generateUniqueContent('Java Performance: The Definite Guide', 'Scott Oaks', [5, 6, 4]) },
        { title: 'Clean Code: A Handbook of Agile Software Craftsmanship', author: 'Robert C. Martin', coverImage: 'python-book-2', content: generateUniqueContent('Clean Code', 'Robert C. Martin', [4, 0, 1]) },
        { title: 'Design Patterns: Elements of Reusable Object-Oriented Software', author: 'Erich Gamma, Richard Helm, Ralph Johnson, John Vlissides', coverImage: 'dsa-book-3', content: generateUniqueContent('Design Patterns', 'Erich Gamma et al.', [4, 6, 3]) },
    ],
  },
  {
    id: 'python-programming',
    name: 'Python Programming',
    books: [
        { title: 'Automate the Boring Stuff with Python', author: 'Al Sweigart', coverImage: 'python-book-1', content: generateUniqueContent('Automate the Boring Stuff with Python', 'Al Sweigart', [7, 3, 1]) },
        { title: 'Fluent Python', author: 'Luciano Ramalho', coverImage: 'python-book-2', content: generateUniqueContent('Fluent Python', 'Luciano Ramalho', [2, 7, 0]) },
        { title: 'Python Crash Course', author: 'Eric Matthes', coverImage: 'python-book-3', content: generateUniqueContent('Python Crash Course', 'Eric Matthes', [1, 2, 7]) },
        { title: 'Learning Python', author: 'Mark Lutz', coverImage: 'python-book-4', content: generateUniqueContent('Learning Python', 'Mark Lutz', [7, 0, 3]) },
        { title: 'Effective Python: 90 Specific Ways to Write Better Python', author: 'Brett Slatkin', coverImage: 'python-book-5', content: generateUniqueContent('Effective Python', 'Brett Slatkin', [4, 7, 2]) },
        { title: 'Python for Data Analysis', author: 'Wes McKinney', coverImage: 'dsa-book-4', content: generateUniqueContent('Python for Data Analysis', 'Wes McKinney', [7, 8, 3]) },
        { title: 'Programming Python', author: 'Mark Lutz', coverImage: 'java-book-5', content: generateUniqueContent('Programming Python', 'Mark Lutz', [7, 0, 1]) },
        { title: 'Head First Python', author: 'Paul Barry', coverImage: 'java-book-2', content: generateUniqueContent('Head First Python', 'Paul Barry', [1, 7, 2]) },
        { title: 'Invent Your Own Computer Games with Python', author: 'Al Sweigart', coverImage: 'python-book-1', content: generateUniqueContent('Invent Your Own Computer Games with Python', 'Al Sweigart', [0, 7, 3]) },
        { title: 'Natural Language Processing with Python', author: 'Steven Bird, Ewan Klein, and Edward Loper', coverImage: 'dsa-book-5', content: generateUniqueContent('Natural Language Processing with Python', 'Steven Bird et al.', [7, 8, 4]) },
    ],
  },
  {
    id: 'data-structures-algorithms',
    name: 'Data Structures & Algorithms',
    books: [
        { title: 'Introduction to Algorithms', author: 'Thomas H. Cormen et al.', coverImage: 'dsa-book-1', content: generateUniqueContent('Introduction to Algorithms', 'Thomas H. Cormen et al.', [3, 1, 4]) },
        { title: 'Grokking Algorithms', author: 'Aditya Bhargava', coverImage: 'dsa-book-2', content: generateUniqueContent('Grokking Algorithms', 'Aditya Bhargava', [3, 2, 0]) },
        { title: 'The Algorithm Design Manual', author: 'Steven S. Skiena', coverImage: 'dsa-book-3', content: generateUniqueContent('The Algorithm Design Manual', 'Steven S. Skiena', [1, 3, 4]) },
        { title: 'Data Structures and Algorithms in Java', author: 'Robert Lafore', coverImage: 'dsa-book-4', content: generateUniqueContent('Data Structures and Algorithms in Java', 'Robert Lafore', [3, 6, 4]) },
        { title: 'Cracking the Coding Interview', author: 'Gayle Laakmann McDowell', coverImage: 'dsa-book-5', content: generateUniqueContent('Cracking the Coding Interview', 'Gayle Laakmann McDowell', [3, 0, 1]) },
        { title: 'Algorithms Unlocked', author: 'Thomas H. Cormen', coverImage: 'dsa-book-1', content: generateUniqueContent('Algorithms Unlocked', 'Thomas H. Cormen', [3, 2, 1]) },
        { title: 'Advanced Data Structures', author: 'Peter Brass', coverImage: 'dbms-book-1', content: generateUniqueContent('Advanced Data Structures', 'Peter Brass', [3, 4, 5]) },
        { title: 'Data Structures and Algorithm Analysis in C++', author: 'Mark Allen Weiss', coverImage: 'c-book-1', content: generateUniqueContent('Data Structures and Algorithm Analysis in C++', 'Mark Allen Weiss', [3, 5, 1]) },
        { title: 'A Common-Sense Guide to Data Structures and Algorithms', author: 'Jay Wengrow', coverImage: 'python-book-3', content: generateUniqueContent('A Common-Sense Guide to Data Structures and Algorithms', 'Jay Wengrow', [3, 1, 0]) },
        { title: 'Algorithms', author: 'Robert Sedgewick & Kevin Wayne', coverImage: 'java-book-1', content: generateUniqueContent('Algorithms', 'Robert Sedgewick & Kevin Wayne', [3, 6, 2]) },
    ],
  },
  {
    id: 'dbms',
    name: 'DBMS',
    books: [
        { title: 'Database System Concepts', author: 'Abraham Silberschatz et al.', coverImage: 'dbms-book-1', content: generateUniqueContent('Database System Concepts', 'Abraham Silberschatz et al.', [8, 2, 0]) },
        { title: 'SQL in 10 Minutes, Sams Teach Yourself', author: 'Ben Forta', coverImage: 'dbms-book-2', content: generateUniqueContent('SQL in 10 Minutes', 'Ben Forta', [8, 1, 2]) },
        { title: 'Fundamentals of Database Systems', author: 'Ramez Elmasri & Shamkant B. Navathe', coverImage: 'dbms-book-3', content: generateUniqueContent('Fundamentals of Database Systems', 'Ramez Elmasri & Shamkant B. Navathe', [8, 4, 1]) },
        { title: 'Database Management Systems', author: 'Raghu Ramakrishnan & Johannes Gehrke', coverImage: 'dbms-book-4', content: generateUniqueContent('Database Management Systems', 'Raghu Ramakrishnan & Johannes Gehrke', [8, 3, 0]) },
        { title: 'Designing Data-Intensive Applications', author: 'Martin Kleppmann', coverImage: 'dbms-book-5', content: generateUniqueContent('Designing Data-Intensive Applications', 'Martin Kleppmann', [8, 0, 4]) },
        { title: 'SQL Performance Explained', author: 'Markus Winand', coverImage: 'dbms-book-2', content: generateUniqueContent('SQL Performance Explained', 'Markus Winand', [8, 5, 4]) },
        { title: 'The Art of SQL', author: 'Stephane Faroult', coverImage: 'dsa-book-3', content: generateUniqueContent('The Art of SQL', 'Stephane Faroult', [8, 4, 1]) },
        { title: 'NoSQL Distilled', author: 'Pramod J. Sadalage & Martin Fowler', coverImage: 'java-book-1', content: generateUniqueContent('NoSQL Distilled', 'Pramod J. Sadalage & Martin Fowler', [8, 3, 2]) },
        { title: 'Learning SQL', author: 'Alan Beaulieu', coverImage: 'dbms-book-2', content: generateUniqueContent('Learning SQL', 'Alan Beaulieu', [8, 1, 0]) },
        { title: 'MongoDB: The Definitive Guide', author: 'Shannon Bradshaw, Eoin Brazil, Kristina Chodorow', coverImage: 'web-book-3', content: generateUniqueContent('MongoDB: The Definitive Guide', 'Shannon Bradshaw et al.', [8, 9, 3]) },
    ],
  },
  {
    id: 'web-programming',
    name: 'Web Programming',
    books: [
        { title: 'Eloquent JavaScript', author: 'Marijn Haverbeke', coverImage: 'web-book-1', content: generateUniqueContent('Eloquent JavaScript', 'Marijn Haverbeke', [9, 1, 3]) },
        { title: 'HTML and CSS: Design and Build Websites', author: 'Jon Duckett', coverImage: 'web-book-2', content: generateUniqueContent('HTML and CSS: Design and Build Websites', 'Jon Duckett', [9, 4, 1]) },
        { title: 'Learning Web Design', author: 'Jennifer Robbins', coverImage: 'web-book-3', content: generateUniqueContent('Learning Web Design', 'Jennifer Robbins', [9, 0, 2]) },
        { title: 'You Don\'t Know JS Yet', author: 'Kyle Simpson', coverImage: 'web-book-4', content: generateUniqueContent('You Don\'t Know JS Yet', 'Kyle Simpson', [9, 6, 3]) },
        { title: 'CSS Secrets', author: 'Lea Verou', coverImage: 'web-book-5', content: generateUniqueContent('CSS Secrets', 'Lea Verou', [9, 2, 4]) },
        { title: 'React: Up & Running', author: 'Stoyan Stefanov', coverImage: 'logo', content: generateUniqueContent('React: Up & Running', 'Stoyan Stefanov', [9, 6, 4]) },
        { title: 'Node.js Design Patterns', author: 'Mario Casciaro', coverImage: 'dsa-book-3', content: generateUniqueContent('Node.js Design Patterns', 'Mario Casciaro', [9, 5, 3]) },
        { title: 'Full-Stack Web Development For Beginners', author: 'Academind', coverImage: 'web-book-1', content: generateUniqueContent('Full-Stack Web Development For Beginners', 'Academind', [9, 8, 0]) },
        { title: 'Don\'t Make Me Think, Revisited', author: 'Steve Krug', coverImage: 'dsa-book-2', content: generateUniqueContent('Don\'t Make Me Think, Revisited', 'Steve Krug', [4, 9, 1]) },
        { title: 'The Road to React', author: 'Robin Wieruch', coverImage: 'java-book-4', content: generateUniqueContent('The Road to React', 'Robin Wieruch', [9, 6, 2]) },
    ],
  },
];


export const categories: Category[] = bookData.map(category => ({
  id: category.id,
  name: category.name,
  books: category.books.map(book => {
    const bookId = `${category.id}-${book.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
    return {
      ...book,
      id: bookId,
      categoryId: category.id,
      categoryName: category.name
    };
  })
}));

export const popularSearches = [
    "Java basics", "C pointer tutorial", "Python data science", "SQL joins", "React hooks"
];

export const allBooks: Book[] = categories.flatMap(category => 
  category.books.map(book => ({
    ...book,
    id: `${category.id}-${book.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
    categoryId: category.id,
    categoryName: category.name
  }))
);
