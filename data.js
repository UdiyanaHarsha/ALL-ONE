
window.ALLONE_DATA = {
  btech: {
    title: "B.Tech",
    university: "JNTUH",
    regulation: "R25",
    branch: "CSE - Data Science",
    subjects: [
      {
        id: "bt1",
        name: "Java Programming",
        code: "CSD101",
        semester: "III",
        icon: "💻",
        description: "Java programming and object-oriented concepts.",
        units: [
          {
            name: "Introduction to Java",
            topics: ["History and features of Java", "JVM, JRE and JDK", "Data types and variables", "Operators and control statements"],
            important: ["Features of Java", "JVM architecture", "Difference between JDK, JRE and JVM"],
            questions: ["Explain the features of Java.", "Differentiate JDK, JRE and JVM.", "Explain Java data types."]
          },
          {
            name: "Classes and Objects",
            topics: ["Classes and objects", "Constructors", "Methods", "Access modifiers", "Encapsulation"],
            important: ["Constructors", "Method overloading", "Encapsulation"],
            questions: ["Explain classes and objects with an example.", "What are constructors?", "Explain encapsulation."]
          },
          {
            name: "Inheritance and Polymorphism",
            topics: ["Types of inheritance", "Method overriding", "Polymorphism", "Abstract classes", "Interfaces"],
            important: ["Types of inheritance", "Method overriding", "Interfaces"],
            questions: ["Explain inheritance in Java.", "Differentiate overloading and overriding.", "Explain interfaces."]
          },
          {
            name: "Exception Handling",
            topics: ["Exception hierarchy", "try and catch", "finally block", "throw and throws"],
            important: ["Exception hierarchy", "try-catch-finally", "throw vs throws"],
            questions: ["Explain exception handling in Java.", "Differentiate throw and throws."]
          },
          {
            name: "Multithreading",
            topics: ["Thread lifecycle", "Creating threads", "Thread methods", "Synchronization"],
            important: ["Thread lifecycle", "Thread creation", "Synchronization"],
            questions: ["Explain the thread lifecycle.", "Describe two ways to create a thread."]
          }
        ]
      },
      {
        id: "bt2",
        name: "Database Management Systems",
        code: "CSD102",
        semester: "III",
        icon: "🗄️",
        description: "Database concepts, SQL and database design.",
        units: [
          {
            name: "Introduction to DBMS",
            topics: ["Database concepts", "DBMS architecture", "Data models", "Database users"],
            important: ["DBMS architecture", "Data models", "Advantages of DBMS"],
            questions: ["Explain the three-schema architecture.", "Describe different data models."]
          },
          {
            name: "Relational Model",
            topics: ["Relations and tuples", "Attributes", "Keys", "Integrity constraints", "Relational algebra"],
            important: ["Primary and foreign keys", "Integrity constraints", "Relational algebra"],
            questions: ["Explain different types of keys.", "Explain relational algebra operations."]
          },
          {
            name: "SQL and Queries",
            topics: ["DDL and DML", "DCL and TCL", "SQL queries", "Joins", "Aggregate functions"],
            important: ["SQL joins", "DDL and DML", "Aggregate functions"],
            questions: ["Differentiate DDL and DML.", "Explain different types of joins."]
          },
          {
            name: "Normalization",
            topics: ["Functional dependencies", "1NF", "2NF", "3NF", "BCNF"],
            important: ["Functional dependencies", "Normal forms", "BCNF"],
            questions: ["Explain 1NF, 2NF and 3NF.", "What is BCNF?"]
          },
          {
            name: "Transactions and Recovery",
            topics: ["ACID properties", "Concurrency control", "Serializability", "Recovery"],
            important: ["ACID properties", "Serializability", "Recovery techniques"],
            questions: ["Explain ACID properties.", "What is serializability?"]
          }
        ]
      },
      {
        id: "bt3",
        name: "Operating Systems",
        code: "CSD103",
        semester: "IV",
        icon: "⚙️",
        description: "Processes, memory and operating system concepts.",
        units: [
          { name: "OS Fundamentals", topics: ["OS functions", "Types of OS", "System calls", "OS architecture"], important: ["Functions of OS", "Types of OS"], questions: ["Explain the functions of an operating system."] },
          { name: "Process Management", topics: ["Process states", "Threads", "CPU scheduling", "Context switching"], important: ["Process states", "CPU scheduling"], questions: ["Explain process states with a diagram."] },
          { name: "Process Synchronization", topics: ["Critical sections", "Semaphores", "Mutex", "Deadlocks"], important: ["Critical section problem", "Semaphores", "Deadlocks"], questions: ["Explain the critical section problem."] },
          { name: "Memory Management", topics: ["Memory allocation", "Paging", "Segmentation", "Virtual memory"], important: ["Paging", "Segmentation", "Virtual memory"], questions: ["Differentiate paging and segmentation."] },
          { name: "File Systems", topics: ["Files", "Directories", "File allocation", "Disk scheduling"], important: ["File allocation methods", "Disk scheduling"], questions: ["Explain file allocation methods."] }
        ]
      },
      {
        id: "bt4",
        name: "Computer Networks",
        code: "CSD104",
        semester: "IV",
        icon: "🌐",
        description: "Computer communication and network protocols.",
        units: [
          { name: "Network Fundamentals", topics: ["Network types", "Topologies", "Transmission media", "OSI model"], important: ["OSI model", "Network topologies"], questions: ["Explain the OSI reference model."] },
          { name: "Data Link Layer", topics: ["Framing", "Error detection", "Error correction", "Flow control"], important: ["Framing", "Error detection"], questions: ["Explain error detection methods."] },
          { name: "Network Layer", topics: ["IP addressing", "Subnetting", "Routing", "Packet forwarding"], important: ["IP addressing", "Subnetting"], questions: ["Explain IP addressing and subnetting."] },
          { name: "Transport Layer", topics: ["TCP", "UDP", "Reliability", "Congestion control"], important: ["TCP vs UDP", "Congestion control"], questions: ["Compare TCP and UDP."] },
          { name: "Application Layer", topics: ["DNS", "HTTP", "Email protocols", "Network applications"], important: ["DNS", "HTTP and HTTPS"], questions: ["Explain DNS and its working."] }
        ]
      },
      {
        id: "bt5",
        name: "Software Engineering",
        code: "CSD105",
        semester: "IV",
        icon: "🖥️",
        description: "Software development and engineering practices.",
        units: [
          { name: "Software Engineering Basics", topics: ["Software characteristics", "Software process", "Process models"], important: ["Software process models"], questions: ["Explain the waterfall model."] },
          { name: "Requirements Engineering", topics: ["Requirements gathering", "Analysis", "Specification", "Validation"], important: ["SRS document", "Requirement validation"], questions: ["Explain the characteristics of a good SRS."] },
          { name: "Software Design", topics: ["Design principles", "Architecture", "UML", "Design patterns"], important: ["UML diagrams", "Design principles"], questions: ["Explain UML diagrams."] },
          { name: "Software Testing", topics: ["Unit testing", "Integration testing", "System testing", "Acceptance testing"], important: ["Testing levels", "Black-box testing"], questions: ["Differentiate black-box and white-box testing."] },
          { name: "Project Management", topics: ["Estimation", "Planning", "Project risks", "Maintenance"], important: ["Project planning", "Risk management"], questions: ["Explain software project risk management."] }
        ]
      },
      {
        id: "bt6",
        name: "Data Structures",
        code: "CSD106",
        semester: "III",
        icon: "📊",
        description: "Algorithms and essential data structures.",
        units: [
          { name: "Arrays and Linked Lists", topics: ["Arrays", "Array operations", "Singly linked lists", "Doubly linked lists"], important: ["Array operations", "Linked list operations"], questions: ["Explain linked list operations."] },
          { name: "Stacks and Queues", topics: ["Stack operations", "Queue operations", "Circular queues", "Applications"], important: ["Stack applications", "Circular queues"], questions: ["Explain stack operations with algorithms."] },
          { name: "Trees", topics: ["Binary trees", "Binary search trees", "Tree traversals", "Balanced trees"], important: ["Tree traversals", "Binary search trees"], questions: ["Explain tree traversal techniques."] },
          { name: "Graphs", topics: ["Graph representation", "BFS", "DFS", "Shortest path"], important: ["BFS", "DFS"], questions: ["Compare BFS and DFS."] },
          { name: "Searching and Sorting", topics: ["Linear search", "Binary search", "Bubble sort", "Merge sort", "Quick sort"], important: ["Binary search", "Merge sort", "Quick sort"], questions: ["Explain merge sort with an example."] }
        ]
      }
    ]
  },

  degree: {
    title: "Degree",
    university: "Osmania University",
    regulation: "Verify current syllabus",
    branch: "B.Sc",
    subjects: [
      {
        id: "dg1",
        name: "Mathematics",
        code: "BSC-MATH",
        semester: "I",
        icon: "📐",
        description: "Demonstration subject. Replace with your official syllabus.",
        units: [
          { name: "Unit 1 — Demo", topics: ["Add official topic 1", "Add official topic 2"], important: ["Add verified important topic"], questions: ["Add question from your prescribed syllabus."] }
        ]
      },
      {
        id: "dg2",
        name: "Computer Science",
        code: "BSC-CS",
        semester: "I",
        icon: "💻",
        description: "Demonstration subject. Replace with your official syllabus.",
        units: [
          { name: "Unit 1 — Demo", topics: ["Add official topic 1", "Add official topic 2"], important: ["Add verified important topic"], questions: ["Add question from your prescribed syllabus."] }
        ]
      },
      {
        id: "dg3",
        name: "Statistics",
        code: "BSC-STAT",
        semester: "I",
        icon: "📊",
        description: "Demonstration subject. Replace with your official syllabus.",
        units: [
          { name: "Unit 1 — Demo", topics: ["Add official topic 1", "Add official topic 2"], important: ["Add verified important topic"], questions: ["Add question from your prescribed syllabus."] }
        ]
      }
    ]
  }
};
