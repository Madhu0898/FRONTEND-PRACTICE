"use strict";

// What we will see and practice in this part

// Diffrenece between Synchronous Programming  &  Synchronous Programming.

// JavaScript Runtime: Call stack, Event Queue, Microtask queue & event loop

// Diffrenece between Synchronous Programming  &  Synchronous Programming:

//-----------------------------------------------------------------------------------------------------------------------------------------------------
//  Synchronous Programming                                   Synchronous Programming
//-----------------------------------------------------------------------------------------------------------------------------------------------------
// Synchronous programming means that tasks are              Tasks are executed independently of the main thread.
// executed sequentlially, one after other.
//-----------------------------------------------------------------------------------------------------------------------------------------------------
// Each ooperation must complete before the next            Program can continue running while waiting for other tasks to complete.
// one begins
//------------------------------------------------------------------------------------------------------------------------------------------------------
// In this model, the program execution is blocked          In this model. the program exection is not blocked until the current task is finished.
// until the current task is finished.
//-----------------------------------------------------------------------------------------------------------------------------------------------------

// JavaScript Runtime:
//--------------------

// What?
// A JavaScript runtime is the environment that executes your code using a JavaScript engine while coordinating asynchronous operations via provided APIs and the event loop.

// | Question                    | One-Line Answer                                                                |
// | --------------------------- | ------------------------------------------------------------------------------ |
// | What is JavaScript Runtime? | It’s an environment where JS runs with engine, APIs, and event loop.           |
// | Why we use it?              | It gives code tools to run and interact smoothly.                              |
// | How we use it?              | Load code in browser or Node, and runtime does the work behind the scenes.     |
// | Process of runtime?         | Engine runs code, APIs handle async, event loop orchestrates execution timing. |

// Call Stack: (LIFO)  [ HANDLE CURRENTLY RUNNING CODE(synchronous)]
//-----------

// | Question                 | One-Line Answer                                                         |
// | ------------------------ | ----------------------------------------------------------------------- |
// | What is Call Stack?      | A stack tracking which function runs now and which are next.            |
// | Why use it?              | Causes correct return flow and handles nested/recursive function calls. |
// | How is it used?          | Automatically pushes on call, pops on return.                           |
// | Process explained simply | Push → execute → pop ensures functions run in order.                    |

//------------------------------------------------------------------------------------------------------------------------

// Macro task queue / Event Queue (FIFO):  [ Executes tasks from the task queue only when the call stack and microtask queue are empty.]
//---------------------------------

// | Question                    | One-Line Answer                                                                             |
// | --------------------------- | ------------------------------------------------------------------------------------------- |
// | **What is Event Queue?**    | A queue of callbacks waiting for the engine to be free.                                     |
// | **Why use it?**             | To hold off async tasks so they run at the right time without blocking.                     |
// | **How we use it?**          | JS runtime puts callbacks there via APIs like `setTimeout` or event handlers—automatically. |
// | **Process of Event Queue:** | When the stack is clear, the event loop takes the next task from it and runs it.            |

//-------------------------------------------------------------------------------------------------------------------------------------------

// Microtask Queue (FIFO):  [Processes all pending microtasks]
//------------------

// | Question                 | One-Line Answer                                                                          |
// | ------------------------ | ---------------------------------------------------------------------------------------- |
// | What is it?              | A high-priority queue for small jobs like Promise callbacks.                             |
// | Why use it?              | Ensures micro-tasks run before next tasks or rendering for consistent execution order.   |
// | How is it used?          | JS runtime automatically enqueues items like `.then()` and `queueMicrotask()` callbacks. |
// | Process explained simply | After code ends, the event loop drains all micro-tasks (including any new ones) first.   |

//-----------------------------------------------------------------------------------------------------------------------------------

// Event loop :  [Continiously checks the call stack and event queue. If the the stack is empty, it moves the first task from the event queue to the call stack.]
//-------------

// | Question                    | One-Line Explanation                                                                                            |
// | --------------------------- | --------------------------------------------------------------------------------------------------------------- |
// | **What is the Event Loop?** | A manager that monitors and orchestrates execution between call stack and task queues.                          |
// | **Why use it?**             | Lets JavaScript handle async tasks efficiently without blocking other operations.                               |
// | **How do we use it?**       | It’s automatic—async APIs hand off callbacks, and the event loop coordinates their execution behind the scenes. |
// | **Process in one line**     | It waits for the stack to be clear, then fetches the next task or microtask to execute.                         |

//--------------------------------------------------------------------------------------------------------------------------------------------------------------------
