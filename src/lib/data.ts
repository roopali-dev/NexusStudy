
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
  books: Omit<Book, 'categoryId' | 'categoryName'>[];
};

const chapters: string[] = [
  // Chapter 1: Introduction to The Art of Programming
  `In the grand tapestry of human innovation, few threads are as vibrant and transformative as computer programming. It is a discipline that blends the rigor of mathematical logic with the creative spirit of artistry. To program a computer is to orchestrate a symphony of silent, swift calculations, turning abstract ideas into tangible, interactive realities. This book, "The Digital Canvas," embarks on a journey into the heart of this modern craft. We will not merely learn a language or a framework; we will explore the mindset, the principles, and the philosophies that underpin elegant, effective, and enduring code. Programming is more than writing instructions; it is a form of problem-solving, a way of thinking, and a medium for creation. Whether you are a novice taking your first steps or a seasoned developer seeking to deepen your understanding, our goal is to illuminate the path toward mastery. We will delve into the core concepts that transcend any single technology: abstraction, modularity, clarity, and efficiency. Through carefully chosen examples and thought-provoking exercises, you will learn to see code not just as a functional tool, but as a medium for expressing complex ideas with beauty and precision. The journey begins with a single line of code, but its destination is a profound and empowered understanding of the digital world we inhabit.`,

  // Chapter 2: The Logic of Problem Solving
  `At its core, programming is the art of solving problems. Before a single line of code is written, a programmer must first become a detective, a strategist, and an architect. This chapter, "Blueprints of Thought," is dedicated to the most crucial and often overlooked phase of development: the deconstruction and analysis of a problem. We will explore structured thinking techniques, such as breaking down large, complex challenges into smaller, manageable sub-problems. You will learn to wield the power of algorithms—the step-by-step recipes that guide a computer to a solution. We will cover fundamental algorithmic strategies like 'divide and conquer,' 'greedy algorithms,' and the basics of recursion. Furthermore, we will introduce pseudocode and flowcharts, essential tools for sketching out logic without getting bogged down in the syntactical details of a specific programming language. This process of abstraction allows us to focus purely on the logic, ensuring our plan is sound before we commit to implementation. By mastering the art of problem decomposition and algorithmic thinking, you will build a robust foundation that makes the subsequent coding process faster, more efficient, and less prone to error. A well-defined blueprint is the key to building a magnificent structure; in programming, a well-defined logical plan is the key to creating brilliant software.`,

  // Chapter 3: The Language of Machines
  `Once a logical blueprint is in place, the programmer's next task is to translate that plan into a language the computer can understand. This chapter, "Speaking in Syntax," introduces the fundamental building blocks of programming languages. We will explore variables, the containers for data that give our programs memory. You'll learn about different data types—integers, floating-point numbers, strings, and booleans—and understand why distinguishing between them is crucial for writing accurate and efficient code. We will then move on to control structures, the statements that allow us to direct the flow of execution. You will master conditional logic with 'if-else' statements, enabling your program to make decisions, and you will learn to handle repetitive tasks with elegance using loops, such as 'for' and 'while'. Finally, we will introduce the concept of functions, reusable blocks of code that perform a specific task. Functions are the cornerstone of modular, organized, and maintainable software. By encapsulating logic within functions, we can build complex systems from simple, testable parts. This chapter provides the grammatical rules and vocabulary for our new language, empowering you to write your first simple, yet complete, programs and take your first concrete steps from abstract logic to a running application.`,

  // Chapter 4: Data Structures
  `Data is the lifeblood of any significant computer program, and how we organize that data is paramount to the program's performance, scalability, and clarity. In this chapter, "Organizing Information," we venture into the world of data structures. These are not merely collections of data, but specialized formats for organizing, processing, retrieving, and storing data to suit specific purposes. We begin with the most fundamental linear structures: arrays and linked lists. You will understand their respective strengths and weaknesses, learning when to use a contiguous block of memory versus a chain of interconnected nodes. From there, we will explore more complex structures. Stacks and queues, with their Last-In-First-Out (LIFO) and First-In-First-Out (FIFO) behaviors, will be revealed as powerful tools for managing tasks and processing states. We will then ascend to non-linear structures, introducing trees and graphs, which are essential for representing hierarchical relationships and network connections. You will learn the basics of traversing these structures and understand how they form the backbone of everything from file systems to social networks. A deep understanding of data structures is what separates a novice programmer from a true software engineer; it is the key to writing code that is not only correct but also efficient and scalable in the face of complexity.`,

  // Chapter 5: The Philosophy of Clean Code
  `Writing code that works is only the first step. Writing code that is clean, readable, and maintainable is the hallmark of a professional. This chapter, "The Craft of Clarity," delves into the principles of software craftsmanship. We will argue that code is read far more often than it is written, and therefore, its primary audience is not the computer, but other human beings (including your future self). We will explore the importance of meaningful names for variables, functions, and classes, transforming cryptic identifiers into a narrative that tells the story of your program. You will learn the art of writing concise, single-purpose functions and the importance of keeping them small and focused. We'll discuss the value of comments—not as a crutch for bad code, but as a tool for explaining the 'why' behind complex decisions. We will also cover principles of formatting and style, understanding how consistent indentation and structure can dramatically improve readability. This philosophy, often called 'Clean Code,' is about taking pride in your work and recognizing that a well-crafted piece of software is a valuable, long-lasting asset. It is a discipline that requires practice and attention to detail, but the reward is software that is easier to debug, extend, and understand, ultimately leading to more robust and reliable systems.`,
];

const generateUniqueContent = (title: string, author: string, chapterIndexes: number[]): string => {
  let content = `# ${title}\n\nBy ${author}\n\n`;
  chapterIndexes.forEach((chapIdx, i) => {
    content += `### Chapter ${i + 1}\n\n${chapters[chapIdx % chapters.length]}\n\n`;
  });
  return content;
};

const bookData: Omit<Category, 'books'> & { books: Omit<Book, 'id' | 'categoryId' | 'categoryName'>[] }[] = [
  {
    id: 'c-programming',
    name: 'C Programming',
    books: [
        { title: 'The C Programming Language', author: 'Brian W. Kernighan', coverImage: 'c-book-1', content: generateUniqueContent('The C Programming Language', 'Brian W. Kernighan', [0, 1, 2]) },
        { title: 'C Programming: A Modern Approach', author: 'K. N. King', coverImage: 'c-book-2', content: generateUniqueContent('C Programming: A Modern Approach', 'K. N. King', [3, 4, 0]) },
        { title: 'Head First C', author: 'David Griffiths', coverImage: 'c-book-3', content: generateUniqueContent('Head First C', 'David Griffiths', [1, 3, 4]) },
        { title: 'C in a Nutshell', author: 'Peter Prinz', coverImage: 'c-book-4', content: generateUniqueContent('C in a Nutshell', 'Peter Prinz', [2, 0, 3]) },
        { title: 'Let Us C', author: 'Yashavant Kanetkar', coverImage: 'c-book-5', content: generateUniqueContent('Let Us C', 'Yashavant Kanetkar', [4, 1, 0]) },
    ],
  },
  {
    id: 'java-programming',
    name: 'Java Programming',
    books: [
        { title: 'Effective Java', author: 'Joshua Bloch', coverImage: 'java-book-1', content: generateUniqueContent('Effective Java', 'Joshua Bloch', [0, 2, 4]) },
        { title: 'Head First Java', author: 'Kathy Sierra', coverImage: 'java-book-2', content: generateUniqueContent('Head First Java', 'Kathy Sierra', [1, 3, 0]) },
        { title: 'Java: The Complete Reference', author: 'Herbert Schildt', coverImage: 'java-book-3', content: generateUniqueContent('Java: The Complete Reference', 'Herbert Schildt', [2, 1, 3]) },
        { title: 'Core Java Volume I', author: 'Cay S. Horstmann', coverImage: 'java-book-4', content: generateUniqueContent('Core Java Volume I', 'Cay S. Horstmann', [3, 4, 1]) },
        { title: 'Thinking in Java', author: 'Bruce Eckel', coverImage: 'java-book-5', content: generateUniqueContent('Thinking in Java', 'Bruce Eckel', [4, 0, 2]) },
    ],
  },
  {
    id: 'python-programming',
    name: 'Python Programming',
    books: [
        { title: 'Automate the Boring Stuff with Python', author: 'Al Sweigart', coverImage: 'python-book-1', content: generateUniqueContent('Automate the Boring Stuff with Python', 'Al Sweigart', [0, 3, 1]) },
        { title: 'Fluent Python', author: 'Luciano Ramalho', coverImage: 'python-book-2', content: generateUniqueContent('Fluent Python', 'Luciano Ramalho', [2, 4, 0]) },
        { title: 'Python Crash Course', author: 'Eric Matthes', coverImage: 'python-book-3', content: generateUniqueContent('Python Crash Course', 'Eric Matthes', [1, 2, 3]) },
        { title: 'Learning Python', author: 'Mark Lutz', coverImage: 'python-book-4', content: generateUniqueContent('Learning Python', 'Mark Lutz', [4, 0, 3]) },
        { title: 'Effective Python', author: 'Brett Slatkin', coverImage: 'python-book-5', content: generateUniqueContent('Effective Python', 'Brett Slatkin', [0, 4, 2]) },
    ],
  },
  {
    id: 'data-structures',
    name: 'Data Structures & Algorithms',
    books: [
        { title: 'Introduction to Algorithms', author: 'Thomas H. Cormen', coverImage: 'dsa-book-1', content: generateUniqueContent('Introduction to Algorithms', 'Thomas H. Cormen', [3, 1, 4]) },
        { title: 'Grokking Algorithms', author: 'Aditya Bhargava', coverImage: 'dsa-book-2', content: generateUniqueContent('Grokking Algorithms', 'Aditya Bhargava', [0, 2, 3]) },
        { title: 'The Algorithm Design Manual', author: 'Steven S. Skiena', coverImage: 'dsa-book-3', content: generateUniqueContent('The Algorithm Design Manual', 'Steven S. Skiena', [1, 4, 2]) },
        { title: 'Data Structures and Algorithms in Java', author: 'Robert Lafore', coverImage: 'dsa-book-4', content: generateUniqueContent('Data Structures and Algorithms in Java', 'Robert Lafore', [0, 3, 4]) },
        { title: 'Cracking the Coding Interview', author: 'Gayle Laakmann McDowell', coverImage: 'dsa-book-5', content: generateUniqueContent('Cracking the Coding Interview', 'Gayle Laakmann McDowell', [2, 0, 1]) },
    ],
  },
  {
    id: 'dbms',
    name: 'DBMS',
    books: [
        { title: 'Database System Concepts', author: 'Abraham Silberschatz', coverImage: 'dbms-book-1', content: generateUniqueContent('Database System Concepts', 'Abraham Silberschatz', [4, 2, 0]) },
        { title: 'SQL in 10 Minutes', author: 'Ben Forta', coverImage: 'dbms-book-2', content: generateUniqueContent('SQL in 10 Minutes', 'Ben Forta', [3, 1, 2]) },
        { title: 'Fundamentals of Database Systems', author: 'Ramez Elmasri', coverImage: 'dbms-book-3', content: generateUniqueContent('Fundamentals of Database Systems', 'Ramez Elmasri', [0, 4, 1]) },
        { title: 'Database Management Systems', author: 'Raghu Ramakrishnan', coverImage: 'dbms-book-4', content: generateUniqueContent('Database Management Systems', 'Raghu Ramakrishnan', [2, 3, 0]) },
        { title: 'Designing Data-Intensive Applications', author: 'Martin Kleppmann', coverImage: 'dbms-book-5', content: generateUniqueContent('Designing Data-Intensive Applications', 'Martin Kleppmann', [1, 0, 4]) },
    ],
  },
  {
    id: 'web-programming',
    name: 'Web Programming',
    books: [
        { title: 'Eloquent JavaScript', author: 'Marijn Haverbeke', coverImage: 'web-book-1', content: generateUniqueContent('Eloquent JavaScript', 'Marijn Haverbeke', [0, 1, 3]) },
        { title: 'HTML and CSS: Design and Build Websites', author: 'Jon Duckett', coverImage: 'web-book-2', content: generateUniqueContent('HTML and CSS: Design and Build Websites', 'Jon Duckett', [2, 4, 1]) },
        { title: 'Learning Web Design', author: 'Jennifer Robbins', coverImage: 'web-book-3', content: generateUniqueContent('Learning Web Design', 'Jennifer Robbins', [3, 0, 2]) },
        { title: 'You Don\'t Know JS Yet', author: 'Kyle Simpson', coverImage: 'web-book-4', content: generateUniqueContent('You Don\'t Know JS Yet', 'Kyle Simpson', [4, 1, 3]) },
        { title: 'CSS Secrets', author: 'Lea Verou', coverImage: 'web-book-5', content: generateUniqueContent('CSS Secrets', 'Lea Verou', [1, 2, 4]) },
    ],
  },
];


export const categories: Category[] = bookData.map(category => ({
  id: category.id,
  name: category.name,
  books: category.books.map(book => ({
    ...book,
    id: `${category.id}-${book.title.toLowerCase().replace(/\s+/g, '-')}`,
    categoryId: category.id,
    categoryName: category.name
  }))
}));

export const popularSearches = [
    "Java basics", "C pointer tutorial", "Python data science", "SQL joins", "React hooks"
];

export const allBooks: Book[] = categories.flatMap(category => category.books);
