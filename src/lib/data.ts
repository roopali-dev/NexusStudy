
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
      { title: 'C: The Complete Reference', author: 'Herbert Schildt', coverImage: 'c-book-6' },
      { title: 'Head First C', author: 'David Griffiths & Dawn Griffiths', coverImage: 'c-book-7' },
      { title: 'Programming with C (Schaum\'s Outlines)', author: 'Byron Gottfried', coverImage: 'c-book-8' },
      { title: 'C Programming: A Modern Approach', author: 'K. N. King', coverImage: 'c-book-9' },
      { title: 'Programming in C', author: 'Stephen G. Kochan', coverImage: 'c-book-10' },
    ],
  },
  {
    id: 'java-programming',
    name: 'Java Programming',
    books: [
      { title: 'Programming with Java', author: 'E. Balagurusamy', coverImage: 'java-book-1' },
      { title: 'Java: The Complete Reference', author: 'Herbert Schildt', coverImage: 'java-book-2' },
      { title: 'Core Java Volume I – Fundamentals', author: 'Cay S. Horstmann', coverImage: 'java-book-3' },
      { title: 'Head First Java', author: 'Kathy Sierra & Bert Bates', coverImage: 'java-book-4' },
      { title: 'Java Programming', author: 'Joyce Farrell', coverImage: 'java-book-5' },
      { title: 'Effective Java', author: 'Joshua Bloch', coverImage: 'java-book-6' },
      { title: 'Object-Oriented Programming with Java', author: 'K. S. Amanpreet Kaur', coverImage: 'java-book-7' },
      { title: 'Java 2: The Complete Reference', author: 'Herbert Schildt', coverImage: 'java-book-8' },
      { title: 'Programming in Java', author: 'Sachin Malhotra & Saurabh Choudhary', coverImage: 'java-book-9' },
      { title: 'Java for Beginners', author: 'Herbert Schildt', coverImage: 'java-book-10' },
    ]
  },
  {
    id: 'python-programming',
    name: 'Python Programming',
    books: [
        { title: 'Programming with Python', author: 'E. Balagurusamy', coverImage: 'python-book-1' },
        { title: 'Python Programming: Using Problem Solving Approach', author: 'Reema Thareja', coverImage: 'python-book-2' },
        { title: 'Learning Python', author: 'Mark Lutz', coverImage: 'python-book-3' },
        { title: 'Python Crash Course', author: 'Eric Matthes', coverImage: 'python-book-4' },
        { title: 'Core Python Programming', author: 'Wesley J. Chun', coverImage: 'python-book-5' },
        { title: 'Head First Python', author: 'Paul Barry', coverImage: 'python-book-6' },
        { title: 'Introduction to Computing Using Python', author: 'David Guttag', coverImage: 'python-book-7' },
        { title: 'Automate the Boring Stuff with Python', author: 'Al Sweigart', coverImage: 'python-book-8' },
        { title: 'Think Python', author: 'Allen B. Downey', coverImage: 'python-book-9' },
        { title: 'Python Programming', author: 'John Zelle', coverImage: 'python-book-10' },
    ],
  },
  {
    id: 'data-structures-algorithms',
    name: 'Data Structures & Algorithms',
    books: [
        { title: 'Data Structures Using C', author: 'Reema Thareja', coverImage: 'dsa-book-1' },
        { title: 'Data Structures and Algorithms Made Easy', author: 'Narasimha Karumanchi', coverImage: 'dsa-book-2' },
        { title: 'Data Structures Using C and C++', author: 'Yedidyah Langsam, Moshe J. Augenstein & Aaron M. Tenenbaum', coverImage: 'dsa-book-3' },
        { title: 'Fundamentals of Data Structures in C', author: 'Ellis Horowitz & Sartaj Sahni', coverImage: 'dsa-book-4' },
        { title: 'Data Structures Using C', author: 'E. Balagurusamy', coverImage: 'dsa-book-5' },
        { title: 'Data Structures and Algorithm Analysis in C', author: 'Mark Allen Weiss', coverImage: 'dsa-book-6' },
        { title: 'Data Structures Through C in Depth', author: 'S. K. Srivastava & Deepali Srivastava', coverImage: 'dsa-book-7' },
        { title: 'An Introduction to Data Structures with Applications', author: 'Jean-Paul Tremblay & Paul G. Sorenson', coverImage: 'dsa-book-8' },
        { title: 'Data Structures Using C++', author: 'D. S. Malik', coverImage: 'dsa-book-9' },
        { title: 'Data Structures Using C', author: 'Seymour Lipschutz', coverImage: 'dsa-book-10' },
    ],
  },
  {
    id: 'fit',
    name: 'Fundamentals of IT',
    books: [
        { title: 'Fundamentals of Information Technology', author: 'Alex Leon & Mathews Leon', coverImage: 'fit-book-1' },
        { title: 'Information Technology – Fundamentals', author: 'P. K. Sinha & Priti Sinha', coverImage: 'fit-book-2' },
        { title: 'Introduction to Information Technology', author: 'V. Rajaraman', coverImage: 'fit-book-3' },
        { title: 'Fundamentals of Information Technology', author: 'D. P. Nagpal', coverImage: 'fit-book-4' },
        { title: 'Information Technology: Concepts and Applications', author: 'G. S. Baluja', coverImage: 'fit-book-5' },
        { title: 'Fundamentals of Computers', author: 'V. Rajaraman', coverImage: 'fit-book-6' },
        { title: 'Information Technology Today', author: 'Suresh K. Basandra', coverImage: 'fit-book-7' },
        { title: 'Computer Fundamentals and Information Technology', author: 'A. Jaiswal', coverImage: 'fit-book-8' },
        { title: 'IT Tools and Applications', author: 'Sanjay Saxena', coverImage: 'fit-book-9' },
        { title: 'Foundations of Information Technology', author: 'Pradeep K. Sinha', coverImage: 'fit-book-10' },
    ],
  },
  {
    id: 'co',
    name: 'Computer Organization',
    books: [
        { title: 'Computer Organization and Architecture', author: 'William Stallings', coverImage: 'co-book-1' },
        { title: 'Computer System Architecture', author: 'M. Morris Mano', coverImage: 'co-book-2' },
        { title: 'Computer Organization', author: 'Carl Hamacher, Zvonko Vranesic & Safwat Zaky', coverImage: 'co-book-3' },
        { title: 'Computer Architecture: A Quantitative Approach', author: 'John L. Hennessy & David A. Patterson', coverImage: 'co-book-4' },
        { title: 'Computer Organization and Design', author: 'David A. Patterson & John L. Hennessy', coverImage: 'co-book-5' },
        { title: 'Computer Architecture and Organization', author: 'John P. Hayes', coverImage: 'co-book-6' },
        { title: 'Structured Computer Organization', author: 'Andrew S. Tanenbaum', coverImage: 'co-book-7' },
        { title: 'Computer Architecture', author: 'Kai Hwang', coverImage: 'co-book-8' },
        { title: 'Introduction to Computer Architecture', author: 'Miles J. Murdocca & Vincent P. Heuring', coverImage: 'co-book-9' },
        { title: 'Computer Organization and Embedded Systems', author: 'Carl Hamacher', coverImage: 'co-book-10' },
    ],
  },
  {
    id: 'digital-logic',
    name: 'Digital Logic',
    books: [
        { title: 'Digital Logic and Computer Design', author: 'M. Morris Mano', coverImage: 'dl-book-1' },
        { title: 'Digital Design', author: 'M. Morris Mano & Michael D. Ciletti', coverImage: 'dl-book-2' },
        { title: 'Digital Principles and Applications', author: 'Donald P. Leach & Albert Paul Malvino', coverImage: 'dl-book-3' },
        { title: 'Digital Electronics', author: 'Anil K. Maini', coverImage: 'dl-book-4' },
        { title: 'Digital Logic Design', author: 'Brian Holdsworth & Clive Woods', coverImage: 'dl-book-5' },
        { title: 'Digital Logic and State Machine Design', author: 'Donald Givone', coverImage: 'dl-book-6' },
        { title: 'Digital Systems: Principles and Applications', author: 'Ronald J. Tocci, Neal S. Widmer & Gregory L. Moss', coverImage: 'dl-book-7' },
        { title: 'Fundamentals of Digital Circuits', author: 'A. Anand Kumar', coverImage: 'dl-book-8' },
        { title: 'Digital Logic Design', author: 'M. Rafiquzzaman', coverImage: 'dl-book-9' },
        { title: 'Switching and Finite Automata Theory', author: 'Zvi Kohavi', coverImage: 'dl-book-10' },
    ],
  },
  {
    id: 'maths',
    name: 'Maths',
    books: [
        { title: 'Advanced Engineering Mathematics', author: 'Erwin Kreyszig', coverImage: 'math-book-1' },
        { title: 'Higher Engineering Mathematics', author: 'B. S. Grewal', coverImage: 'math-book-2' },
        { title: 'Engineering Mathematics', author: 'K. A. Stroud', coverImage: 'math-book-3' },
        { title: 'Discrete Mathematics and Its Applications', author: 'Kenneth H. Rosen', coverImage: 'math-book-4' },
        { title: 'Discrete Mathematical Structures', author: 'Kolman, Busby & Ross', coverImage: 'math-book-5' },
        { title: 'Linear Algebra and Its Applications', author: 'Gilbert Strang', coverImage: 'math-book-6' },
        { title: 'Calculus', author: 'Thomas & Finney', coverImage: 'math-book-7' },
        { title: 'Engineering Mathematics', author: 'C. S. Balamurugan & G. Sankaranarayanan', coverImage: 'math-book-8' },
        { title: 'Applied Mathematics', author: 'R. S. Aggarwal', coverImage: 'math-book-9' },
        { title: 'Higher Algebra', author: 'Hall & Knight', coverImage: 'math-book-10' },
    ],
  },
  {
    id: 'c-plus-plus',
    name: 'C++',
    books: [
        { title: 'Object-Oriented Programming with C++', author: 'E. Balagurusamy', coverImage: 'cpp-book-1' },
        { title: 'The C++ Programming Language', author: 'Bjarne Stroustrup', coverImage: 'cpp-book-2' },
        { title: 'Programming with C++', author: 'D. Ravichandran', coverImage: 'cpp-book-3' },
        { title: 'C++ How to Program', author: 'Paul Deitel & Harvey Deitel', coverImage: 'cpp-book-4' },
        { title: 'Object-Oriented Programming in C++', author: 'Robert Lafore', coverImage: 'cpp-book-5' },
        { title: 'C++ Programming', author: 'Yashavant P. Kanetkar', coverImage: 'cpp-book-6' },
        { title: 'Beginning C++ Programming', author: 'Richard Grimes', coverImage: 'cpp-book-7' },
        { title: 'Programming Principles and Practice Using C++', author: 'Bjarne Stroustrup', coverImage: 'cpp-book-8' },
        { title: 'Let Us C++', author: 'Yashavant P. Kanetkar', coverImage: 'cpp-book-9' },
        { title: 'C++ Primer', author: 'Stanley B. Lippman, Josée Lajoie & Barbara E. Moo', coverImage: 'cpp-book-10' },
    ],
  },
  {
    id: 'dbms',
    name: 'DBMS',
    books: [
        { title: 'Database System Concepts', author: 'Abraham Silberschatz, Henry F. Korth & S. Sudarshan', coverImage: 'dbms-book-1' },
        { title: 'Fundamentals of Database Systems', author: 'Ramez Elmasri & Shamkant B. Navathe', coverImage: 'dbms-book-2' },
        { title: 'Database Management Systems', author: 'Raghu Ramakrishnan & Johannes Gehrke', coverImage: 'dbms-book-3' },
        { title: 'An Introduction to Database Systems', author: 'C. J. Date', coverImage: 'dbms-book-4' },
        { title: 'Database Systems: Design, Implementation, and Management', author: 'Carlos Coronel & Steven Morris', coverImage: 'dbms-book-5' },
        { title: 'Database Management Systems', author: 'G. K. Gupta', coverImage: 'dbms-book-6' },
        { title: 'Database Systems', author: 'Thomas Connolly & Carolyn Begg', coverImage: 'dbms-book-7' },
        { title: 'Database Management Systems', author: 'P. K. Sinha', coverImage: 'dbms-book-8' },
        { title: 'Fundamentals of Database Management Systems', author: 'Alex Leon & Mathews Leon', coverImage: 'dbms-book-9' },
        { title: 'Principles of Database Management', author: 'James Martin', coverImage: 'dbms-book-10' },
    ],
  },
  {
    id: 'web-programming',
    name: 'Web Programming',
    books: [
        { title: 'Web Programming: Building Internet Applications', author: 'John Dean', coverImage: 'web-book-1' },
        { title: 'Programming the World Wide Web', author: 'Robert W. Sebesta', coverImage: 'web-book-2' },
        { title: 'Web Technologies: HTML, CSS, JavaScript, PHP, JSP, ASP.NET', author: 'Uttam K. Roy', coverImage: 'web-book-3' },
        { title: 'Internet & World Wide Web: How to Program', author: 'Paul Deitel & Harvey Deitel', coverImage: 'web-book-4' },
        { title: 'Beginning Web Programming with HTML, XHTML, and CSS', author: 'Jon Duckett', coverImage: 'web-book-5' },
        { title: 'Learning Web Design', author: 'Jennifer Niederst Robbins', coverImage: 'web-book-6' },
        { title: 'Web Technologies', author: 'Achyut S. Godbole & Atul Kahate', coverImage: 'web-book-7' },
        { title: 'Web Programming', author: 'Chris Bates', coverImage: 'web-book-8' },
        { title: 'PHP and MySQL Web Development', author: 'Luke Welling & Laura Thomson', coverImage: 'web-book-9' },
        { title: 'Web Design with HTML, CSS, JavaScript and jQuery', author: 'Jon Duckett', coverImage: 'web-book-10' },
    ],
  },
  {
    id: 'computer-graphics',
    name: 'Computer Graphics',
    books: [
        { title: 'Computer Graphics', author: 'Donald Hearn & M. Pauline Baker', coverImage: 'cg-book-1' },
        { title: 'Computer Graphics with OpenGL', author: 'Donald Hearn, M. Pauline Baker & Warren Carithers', coverImage: 'cg-book-2' },
        { title: 'Computer Graphics: Principles and Practice', author: 'Foley, van Dam, Feiner & Hughes', coverImage: 'cg-book-3' },
        { title: 'Computer Graphics', author: 'Steven Harrington', coverImage: 'cg-book-4' },
        { title: 'Fundamentals of Computer Graphics', author: 'Peter Shirley', coverImage: 'cg-book-5' },
        { title: 'Introduction to Computer Graphics', author: 'James D. Foley', coverImage: 'cg-book-6' },
        { title: 'Computer Graphics Using OpenGL', author: 'F. S. Hill Jr. & Stephen M. Kelley', coverImage: 'cg-book-7' },
        { title: 'Computer Graphics', author: 'Zhigang Xiang', coverImage: 'cg-book-8' },
        { title: 'Interactive Computer Graphics', author: 'Edward Angel & Dave Shreiner', coverImage: 'cg-book-9' },
        { title: 'Computer Graphics and Multimedia', author: 'D. P. Mukherjee', coverImage: 'cg-book-10' },
    ],
  },
  {
    id: 'digital-marketing',
    name: 'Digital Marketing',
    books: [
        { title: 'Digital Marketing', author: 'Seema Gupta', coverImage: 'dm-book-1' },
        { title: 'Digital Marketing: Strategy, Implementation and Practice', author: 'Dave Chaffey & Fiona Ellis-Chadwick', coverImage: 'dm-book-2' },
        { title: 'Digital Marketing Essentials', author: 'Jeff Larson & Stuart Draper', coverImage: 'dm-book-3' },
        { title: 'Understanding Digital Marketing', author: 'Damian Ryan', coverImage: 'dm-book-4' },
        { title: 'Digital Marketing: Concepts & Cases', author: 'Kedarnath Prasad & Amit Kumar', coverImage: 'dm-book-5' },
        { title: 'Internet Marketing', author: 'Mary Lou Roberts', coverImage: 'dm-book-6' },
        { title: 'Digital Marketing for Dummies', author: 'Ryan Deiss & Russ Henneberry', coverImage: 'dm-book-7' },
        { title: 'Digital and Social Media Marketing', author: 'Philip Kotler, Hermawan Kartajaya & Iwan Setiawan', coverImage: 'dm-book-8' },
        { title: 'Online Marketing Inside Out', author: 'Faris Yakob', coverImage: 'dm-book-9' },
        { title: 'Digital Marketing Analytics', author: 'Chuck Hemann & Ken Burbary', coverImage: 'dm-book-10' },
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
