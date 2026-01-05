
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
  id:string;
  name: string;
  books: Book[];
};

const paragraphs: string[] = [
  "In the realm of software development, the principle of 'Don't Repeat Yourself' (DRY) is a cornerstone of writing clean and maintainable code. It advocates for reducing the repetition of information of all kinds, being especially concerned with code duplication. When the DRY principle is applied successfully, any modification to a single element of a system does not require a change in other, logically unrelated elements. Instead, the change is managed in one place, and the effects are propagated through the system. This approach not only saves time and reduces the risk of errors but also improves the clarity and readability of the codebase, making it easier for new developers to understand and contribute.",
  "At its heart, programming is about solving problems. Before a single line of code is written, a developer must first embody the roles of a detective, a strategist, and an architect. This initial phase of deconstruction and analysis is paramount. We explore structured thinking techniques, such as breaking down large, complex challenges into smaller, more manageable sub-problems. This allows for a clearer path to a solution. You will learn to wield the power of algorithms—the step-by-step recipes that guide a computer. We will cover fundamental strategies like 'divide and conquer,' 'greedy algorithms,' and the basics of recursion, which are essential tools in a programmer's arsenal for tackling complex tasks efficiently.",
  "Once a logical blueprint is in place, the programmer's next task is to translate that plan into a language the computer can understand. This introduces the fundamental building blocks of programming languages. We will explore variables, which are the containers for data that give our programs memory. You'll learn about different data types—such as integers, floating-point numbers, strings, and booleans—and understand why distinguishing between them is crucial for writing accurate and efficient code. This foundation is essential for building any program, regardless of its complexity or purpose, as it dictates how information is stored and manipulated.",
  "Control structures are the statements that allow us to direct the flow of execution in a program. You will master conditional logic with 'if-else' statements, enabling your program to make decisions based on different conditions. You will also learn to handle repetitive tasks with elegance using loops, such as 'for' and 'while' loops, which are fundamental for iterating over data or executing a block of code multiple times. Finally, we will introduce the concept of functions—reusable blocks of code that perform a specific task. Functions are the cornerstone of modular, organized, and maintainable software, allowing us to build complex systems from simple, testable parts and avoid code duplication.",
  "Data is the lifeblood of any significant computer program, and how we organize that data is paramount to the program's performance, scalability, and clarity. This is where data structures come into play. These are not merely collections of data but specialized formats for organizing, processing, retrieving, and storing data to suit specific purposes. We begin with the most fundamental linear structures: arrays and linked lists. You will understand their respective strengths and weaknesses, learning when to use a contiguous block of memory versus a chain of interconnected nodes. A solid grasp of data structures is what elevates a coder to a true software engineer.",
  "Writing code that works is only the first step. Writing code that is clean, readable, and maintainable is the hallmark of a professional. This section delves into the principles of software craftsmanship. We argue that code is read far more often than it is written; therefore, its primary audience is not the computer but other human beings, including your future self. We will explore the importance of meaningful names for variables, functions, and classes, which can transform cryptic identifiers into a narrative that tells the story of your program. This philosophy, often called 'Clean Code,' is about taking pride in your work and recognizing that a well-crafted piece of software is a valuable, long-lasting asset.",
  "Delving deeper into the C language reveals its true power and versatility. This chapter focuses on advanced concepts that are critical for systems programming and performance-critical applications. We will master pointers, exploring pointer arithmetic, function pointers, and multi-level pointers to manipulate memory directly and efficiently. Understanding memory management is another key topic; we'll cover dynamic memory allocation with malloc(), calloc(), realloc(), and free(), learning how to manage the heap to build flexible data structures. These advanced topics are what give C its reputation as a powerful language for operating systems, embedded systems, and high-performance computing.",
  "Java's popularity stems from its robust implementation of the Object-Oriented Programming (OOP) paradigm. This chapter is a deep dive into the four pillars of OOP: Encapsulation, Inheritance, Polymorphism, and Abstraction. We will learn how to design classes and create objects, encapsulating data and behavior into tidy, reusable blueprints. You will understand how inheritance allows you to create new classes that reuse, extend, and modify the behavior of existing classes. We'll explore polymorphism, the ability of an object to take on many forms, through method overriding and overloading. Finally, we'll cover abstract classes and interfaces, which allow you to define contracts for a group of related classes.",
  "Python has become the de-facto language for data science, and this chapter will show you why. We will explore the powerful libraries that make up the Python data science ecosystem. We'll start with NumPy for efficient numerical computation and array manipulation. Then, we'll dive into Pandas, the essential tool for data manipulation and analysis, learning how to work with its powerful DataFrame objects to clean, transform, merge, and reshape data. We will also introduce Matplotlib and Seaborn for data visualization, creating insightful plots and charts to uncover patterns in your data. This provides a practical, hands-on introduction to using Python for the entire data analysis workflow.",
  "In a data-driven world, understanding databases is a non-negotiable skill. This chapter covers the fundamentals of database design and the Structured Query Language (SQL). We will start with the relational model, learning about entities, attributes, and relationships. You'll learn how to design a normalized database schema to reduce redundancy and improve data integrity using concepts like primary keys and foreign keys. The second half of the chapter is a practical guide to SQL. We will cover everything from basic SELECT statements to filter and sort data, to more advanced concepts like JOINs for combining data from multiple tables, aggregate functions, and subqueries.",
  "This chapter demystifies the process of building modern web applications. We will explore the fundamental technologies that power the web: HTML for structuring content, CSS for styling and layout, and JavaScript for interactivity. You will learn how these three languages work together in the browser to create rich user experiences. We will then move to the server-side, introducing the concepts of client-server architecture, HTTP requests and responses, and REST APIs. We'll explore a modern web framework like Express.js (for Node.js) or Django (for Python) to understand how to handle routing, process data, and interact with a database, giving you a full-stack perspective.",
  "Version control is an indispensable tool in modern software development, and Git is the industry standard. This section introduces the core concepts of Git, enabling you to track changes in your codebase, collaborate with other developers, and manage different versions of your project. You will learn how to create a repository, commit changes, and view your project's history. We will cover branching and merging, which are powerful features that allow you to work on new features in isolation without affecting the main codebase. Understanding how to resolve merge conflicts is also a critical skill that we will address. Finally, we'll explore how to work with remote repositories on platforms like GitHub, pushing your changes and pulling updates from others, which is the foundation of collaborative software development.",
  "Asynchronous programming is a critical concept in modern application development, especially for tasks that involve waiting for external resources like network requests or file system operations. We will explore how asynchronous code, using features like Promises and async/await in JavaScript, can prevent your application from becoming unresponsive. Instead of blocking the main thread, asynchronous operations allow the program to continue executing other tasks while waiting for the long-running task to complete. This leads to a much smoother user experience, particularly in web applications and servers that need to handle multiple concurrent requests efficiently. We will cover the event loop, callback functions, and how to chain and handle errors in asynchronous operations, providing you with the tools to write efficient, non-blocking code.",
  "Software testing is not an afterthought but a crucial part of the development lifecycle that ensures the quality, reliability, and correctness of your code. This section introduces the different levels of testing, including unit tests, which verify individual components or functions in isolation; integration tests, which check how different parts of your system work together; and end-to-end tests, which simulate real user scenarios from start to finish. You will learn about testing frameworks and how to write effective test cases that cover both expected behavior and edge cases. Adopting a Test-Driven Development (TDD) approach, where you write tests before you write the implementation code, can also significantly improve your design and lead to more robust and maintainable software. Investing in a solid testing strategy saves time in the long run by catching bugs early and providing a safety net for future refactoring.",
  "Beyond programming languages and tools, understanding software architecture is key to building scalable and resilient systems. This topic explores various architectural patterns, such as monolithic, microservices, and serverless architectures. We will discuss the trade-offs of each approach, considering factors like development speed, scalability, fault isolation, and operational complexity. You will learn about design principles like separation of concerns, single responsibility, and dependency inversion, which help in creating loosely coupled and highly cohesive components. A well-designed architecture provides a solid foundation for your application, making it easier to extend, maintain, and adapt to changing requirements over time. It's the high-level blueprint that guides the structure and evolution of your entire system.",
  "Computer security is a field of utmost importance, dedicated to protecting systems, networks, and data from unauthorized access, use, disclosure, disruption, modification, or destruction. It is a broad discipline that encompasses a wide range of practices, technologies, and principles. Core concepts include confidentiality, which ensures that information is not disclosed to unauthorized individuals; integrity, which maintains the accuracy and completeness of data; and availability, which ensures that systems and data are accessible when needed. Security professionals employ a variety of tools and techniques, such as cryptography for securing communications, access control mechanisms to restrict user permissions, and regular security audits to identify and mitigate vulnerabilities. In an increasingly connected world, the need for robust computer security measures has never been more critical, as threats continue to evolve in sophistication and scale.",
  "Operating systems (OS) serve as the fundamental layer of software that manages all the hardware resources of a computer and provides common services for computer programs. An OS acts as an intermediary between the user and the computer hardware, making the computer more user-friendly and efficient. Key responsibilities of an operating system include process management, which involves allocating resources to and managing the execution of programs; memory management, which oversees the allocation and deallocation of memory space as required by different programs; file system management, which organizes files and directories on storage devices; and device management, which controls the interaction with peripheral devices like printers and keyboards. Popular examples of operating systems include Microsoft Windows, macOS, and Linux, each offering a unique set of features and user interfaces but all performing these essential core functions.",
  "Computer networking is the practice of connecting two or more computing devices together for the purpose of sharing data and resources. These connections are established using either cable media (like Ethernet) or wireless media (like Wi-Fi). The foundation of modern networking is the Internet Protocol (IP) suite, which provides a standardized set of communication protocols. This suite is often conceptualized in layers, such as the TCP/IP model, which includes the Application, Transport, Internet, and Link layers. Each layer is responsible for a specific aspect of communication, from physical transmission of bits to application-level data exchange. Networks can vary in size from a small Personal Area Network (PAN) to the globe-spanning Internet. Understanding networking is crucial for developing distributed applications, ensuring secure communication, and managing the infrastructure that powers our digital world.",
  "Digital logic is the foundation upon which all digital computers are built. It deals with a binary system of values, typically represented as 0 and 1, and the logical operations that can be performed on them. These operations are implemented using logic gates, which are electronic circuits that perform basic logical functions like AND, OR, and NOT. By combining these gates, more complex circuits, known as combinational and sequential logic circuits, can be constructed. Combinational circuits, such as adders and decoders, produce an output based solely on their current input values. Sequential circuits, such as flip-flops and counters, have memory and their output depends on both the current input and the previous state of the circuit. This ability to store state is what enables the creation of computer memory and processors, making digital logic the fundamental building block of all modern digital electronics.",
  "Computer graphics is a sub-field of computer science which deals with generating images with the aid of computers. Today, computer graphics is a core technology in digital photography, film, video games, cell phone and computer displays, and many specialized applications. A great deal of specialized hardware and software has been developed, with the displays of most devices being driven by computer graphics hardware. It is a vast and recently developed area of computer science. The phrase was coined in 1960 by computer graphics researchers Verne Hudson and William Fetter of Boeing. It is often abbreviated as CG, or usually in the context of film as computer-generated imagery (CGI). The non-artistic aspects of computer graphics are the subject of computer science research. Some topics in computer graphics include user interface design, sprite graphics, vector graphics, 3D modeling, shaders, GPU design, and computer vision, among others."
];

const generateUniqueContent = (title: string, author: string, paragraphCount: number, salt: number): string => {
  let content = '';
  for (let i = 0; i < paragraphCount; i++) {
    // Use a simple hashing function on title and index to get a varied starting point
    const titleCharCodeSum = title.split('').reduce((sum, char) => sum + char.charCodeAt(0), 0);
    const index = (titleCharCodeSum + i + salt) % paragraphs.length;
    content += paragraphs[index] + '\n\n';
  }
  return content.trim();
};

const bookData: Omit<Category, 'books'> & { books: Omit<Book, 'id' | 'categoryId' | 'categoryName' | 'content'>[] }[] = [
  {
    id: 'c-programming',
    name: 'C Programming',
    books: [
        { title: 'Programming in ANSI C', author: 'E. Balagurusamy', coverImage: 'c-book-1' },
        { title: 'Let Us C', author: 'Yashavant Kanetkar', coverImage: 'c-book-2' },
        { title: 'The C Programming Language', author: 'Brian W. Kernighan & Dennis M. Ritchie', coverImage: 'c-book-3' },
        { title: 'Computer Fundamentals and Programming in C', author: 'Reema Thareja', coverImage: 'c-book-4' },
        { title: 'C in Depth', author: 'Deepali Srivastava & S. K. Srivastava', coverImage: 'c-book-5' },
        { title: 'C: The Complete Reference', author: 'Herbert Schildt', coverImage: 'dbms-book-4' },
        { title: 'Head First C', author: 'David Griffiths & Dawn Griffiths', coverImage: 'java-book-2' },
        { title: 'Programming with C (Schaum\'s Outlines)', author: 'Byron Gottfried', coverImage: 'c-book-3' },
        { title: 'C Programming: A Modern Approach', author: 'K. N. King', coverImage: 'c-book-4' },
        { title: 'Programming in C', author: 'Stephen G. Kochan', coverImage: 'c-book-5' },
    ],
  },
  {
    id: 'java-programming',
    name: 'Java Programming',
    books: [
        { title: 'Effective Java', author: 'Joshua Bloch', coverImage: 'java-book-1' },
        { title: 'Head First Java', author: 'Kathy Sierra & Bert Bates', coverImage: 'java-book-2' },
        { title: 'Java: The Complete Reference', author: 'Herbert Schildt', coverImage: 'java-book-3' },
        { title: 'Core Java Volume I -- Fundamentals', author: 'Cay S. Horstmann', coverImage: 'java-book-4' },
        { title: 'Thinking in Java', author: 'Bruce Eckel', coverImage: 'java-book-5' },
        { title: 'Java Concurrency in Practice', author: 'Brian Goetz', coverImage: 'dsa-book-1' },
        { title: 'Spring in Action', author: 'Craig Walls', coverImage: 'web-book-1' },
        { title: 'Java Performance: The Definite Guide', author: 'Scott Oaks', coverImage: 'dsa-book-2' },
        { title: 'Clean Code: A Handbook of Agile Software Craftsmanship', author: 'Robert C. Martin', coverImage: 'python-book-2' },
        { title: 'Design Patterns: Elements of Reusable Object-Oriented Software', author: 'Erich Gamma, Richard Helm, Ralph Johnson, John Vlissides', coverImage: 'dsa-book-3' },
    ],
  },
  {
    id: 'python-programming',
    name: 'Python Programming',
    books: [
        { title: 'Automate the Boring Stuff with Python', author: 'Al Sweigart', coverImage: 'python-book-1' },
        { title: 'Fluent Python', author: 'Luciano Ramalho', coverImage: 'python-book-2' },
        { title: 'Python Crash Course', author: 'Eric Matthes', coverImage: 'python-book-3' },
        { title: 'Learning Python', author: 'Mark Lutz', coverImage: 'python-book-4' },
        { title: 'Effective Python: 90 Specific Ways to Write Better Python', author: 'Brett Slatkin', coverImage: 'python-book-5' },
        { title: 'Python for Data Analysis', author: 'Wes McKinney', coverImage: 'dsa-book-4' },
        { title: 'Programming Python', author: 'Mark Lutz', coverImage: 'java-book-5' },
        { title: 'Head First Python', author: 'Paul Barry', coverImage: 'java-book-2' },
        { title: 'Invent Your Own Computer Games with Python', author: 'Al Sweigart', coverImage: 'python-book-1' },
        { title: 'Natural Language Processing with Python', author: 'Steven Bird, Ewan Klein, and Edward Loper', coverImage: 'dsa-book-5' },
    ],
  },
  {
    id: 'data-structures-algorithms',
    name: 'Data Structures & Algorithms',
    books: [
        { title: 'Introduction to Algorithms', author: 'Thomas H. Cormen et al.', coverImage: 'dsa-book-1' },
        { title: 'Grokking Algorithms', author: 'Aditya Bhargava', coverImage: 'dsa-book-2' },
        { title: 'The Algorithm Design Manual', author: 'Steven S. Skiena', coverImage: 'dsa-book-3' },
        { title: 'Data Structures and Algorithms in Java', author: 'Robert Lafore', coverImage: 'dsa-book-4' },
        { title: 'Cracking the Coding Interview', author: 'Gayle Laakmann McDowell', coverImage: 'dsa-book-5' },
        { title: 'Algorithms Unlocked', author: 'Thomas H. Cormen', coverImage: 'dsa-book-1' },
        { title: 'Advanced Data Structures', author: 'Peter Brass', coverImage: 'dbms-book-1' },
        { title: 'Data Structures and Algorithm Analysis in C++', author: 'Mark Allen Weiss', coverImage: 'c-book-1' },
        { title: 'A Common-Sense Guide to Data Structures and Algorithms', author: 'Jay Wengrow', coverImage: 'python-book-3' },
        { title: 'Algorithms', author: 'Robert Sedgewick & Kevin Wayne', coverImage: 'java-book-1' },
    ],
  },
  {
    id: 'dbms',
    name: 'DBMS',
    books: [
        { title: 'Database System Concepts', author: 'Abraham Silberschatz et al.', coverImage: 'dbms-book-1' },
        { title: 'SQL in 10 Minutes, Sams Teach Yourself', author: 'Ben Forta', coverImage: 'dbms-book-2' },
        { title: 'Fundamentals of Database Systems', author: 'Ramez Elmasri & Shamkant B. Navathe', coverImage: 'dbms-book-3' },
        { title: 'Database Management Systems', author: 'Raghu Ramakrishnan & Johannes Gehrke', coverImage: 'dbms-book-4' },
        { title: 'Designing Data-Intensive Applications', author: 'Martin Kleppmann', coverImage: 'dbms-book-5' },
        { title: 'SQL Performance Explained', author: 'Markus Winand', coverImage: 'dbms-book-2' },
        { title: 'The Art of SQL', author: 'Stephane Faroult', coverImage: 'dsa-book-3' },
        { title: 'NoSQL Distilled', author: 'Pramod J. Sadalage & Martin Fowler', coverImage: 'java-book-1' },
        { title: 'Learning SQL', author: 'Alan Beaulieu', coverImage: 'dbms-book-2' },
        { title: 'MongoDB: The Definitive Guide', author: 'Shannon Bradshaw, Eoin Brazil, Kristina Chodorow', coverImage: 'web-book-3' },
    ],
  },
  {
    id: 'web-programming',
    name: 'Web Programming',
    books: [
        { title: 'Eloquent JavaScript', author: 'Marijn Haverbeke', coverImage: 'web-book-1' },
        { title: 'HTML and CSS: Design and Build Websites', author: 'Jon Duckett', coverImage: 'web-book-2' },
        { title: 'Learning Web Design', author: 'Jennifer Robbins', coverImage: 'web-book-3' },
        { title: 'You Don\'t Know JS Yet', author: 'Kyle Simpson', coverImage: 'web-book-4' },
        { title: 'CSS Secrets', author: 'Lea Verou', coverImage: 'web-book-5' },
        { title: 'React: Up & Running', author: 'Stoyan Stefanov', coverImage: 'logo' },
        { title: 'Node.js Design Patterns', author: 'Mario Casciaro', coverImage: 'dsa-book-3' },
        { title: 'Full-Stack Web Development For Beginners', author: 'Academind', coverImage: 'web-book-1' },
        { title: 'Don\'t Make Me Think, Revisited', author: 'Steve Krug', coverImage: 'dsa-book-2' },
        { title: 'The Road to React', author: 'Robin Wieruch', coverImage: 'java-book-4' },
    ],
  },
];


export const categories: Category[] = bookData.map((category, catIndex) => ({
  id: category.id,
  name: category.name,
  books: category.books.map((book, bookIndex) => {
    const bookId = `${category.id}-${book.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
    return {
      ...book,
      id: bookId,
      categoryId: category.id,
      categoryName: category.name,
      content: generateUniqueContent(book.title, book.author, 40, catIndex + bookIndex),
    };
  })
}));

export const popularSearches = [
    "Java basics", "C pointer tutorial", "Python data science", "SQL joins", "React hooks"
];

export const allBooks: Book[] = categories.flatMap(category => category.books);
