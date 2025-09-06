// Import the main CSS styling for the app
import './App.css';

// Import React hooks: 
// useReducer = for state management
// useEffect = for running code when something changes (like loading data)
import { useEffect, useReducer } from 'react';

// Import components for routing (changing pages without reloading)
import { BrowserRouter, Route, Routes } from 'react-router-dom';

// Import the different components (pages/sections) of the app
import Active from './components/Active';
import Completed from './components/Completed';
import AllTask from './components/AllTask';
import Layout from './components/Layout';
import Header from './components/Header/Header';
import Login from './components/Login';
import Register from './components/Register';

// Import Contexts - used to share data across components
import TaskContext from './context/TaskContext';
import TokenContext from './context/TokenContext';

// Import reducer functions - handle how data (state) changes
import taskReducer from './reducer/taskReducer';
import tokenReducer from './reducer/tokenReducer';
import userReducer from './reducer/userReducer';

// Import axios (used to make API calls to backend)
import axios from './Axios/axios.js';

// Main App component - this is where your app starts
function App() {

  const token = JSON.parse(localStorage.getItem("authToken"));

  const [tasks, dispatch] = useReducer(taskReducer, []);

/* all reducers are because to get data immedeately for frontend, no need to call backeend and fetch data
 // actuall dispatch function sends actions based on which tasks token get changed by watching into reducer function
 so, usertoken, userdata, taskdata has current datas req for frontend
*/
 
  const [userToken, tokenDispatch] = useReducer(tokenReducer, token);

  const [user, userDispatch] = useReducer(userReducer, {});

  useEffect(() => {
    console.log("App.js");  

    // Function to get user info from backend, only usertoken changes not every time we add task
    const fetchUser = async () => {
      try {
        console.log("fetchUser");
        // Call GET /user/getUser with Authorization token
        const res = await axios.get("/user/getUser", {
          headers: {
            Authorization: `Bearer ${userToken}` // Pass token in request header
          }
        });

        // Save user info to state using reducer
        userDispatch({ type: "SET_USER", payload: res.data.user });
      } catch (error) {
        console.log(error);  // Show error if request fails
      }
    };

    // Only call fetchUser if token exists
    if (userToken) {
      fetchUser();
    }
  }, [userToken]); // Run this code when userToken changes

  // When userToken changes (or app loads), fetch the user's tasks from backend,only usertoken changes not every time we add task
  useEffect(() => {
    // Function to get task list
    const fetchTasks = async () => {
      try {
        console.log("fetchTasks");
        // Call GET /task/getTask with Authorization token
        const res = await axios.get("/task/getTask", {
          headers: {
            Authorization: `Bearer ${userToken}`
          }
        });

        // Save tasks to state using reducer
        dispatch({ type: "SET_TASK", payload: res.data });
      } catch (error) {
        console.log(error);  // Show error if request fails
      }
    };

    // Only call fetchTasks if token exists
    if (userToken) {
      fetchTasks();
    }
  }, [userToken]); // Run this code when userToken changes

  // Return the JSX (what gets shown on screen)
  return (
    // Enable routing (multiple pages without refreshing browser)
    <BrowserRouter>

      {/* Make token, user, and dispatch functions available to all components */}
      <TokenContext.Provider value={{ userToken, tokenDispatch, user, userDispatch }}>

        {/* Make tasks and dispatch function available to all components */}
        <TaskContext.Provider value={{ tasks, dispatch }}>

          {/* Define all the routes (pages) of your app */}
          <Routes>

            {/* Root route - Header will always show */}
            <Route path="/" element={<Header />}>

              {/* Nested route:
                  - If user is logged in (token exists), show the Layout with tasks
                  - Otherwise, show Login page
              */}
              <Route path='/' element={token ? <Layout /> : <Login />}>  

                {/* Default page inside Layout: shows all tasks */}
                <Route index element={<AllTask />} />

                {/* Page to show only active tasks */}
                <Route path="active" element={<Active />} />

                {/* Page to show only completed tasks */}
                <Route path="completed" element={<Completed />} />
              </Route>

              {/* Route for Login page */}
              <Route path="/login" element={<Login />} />

              {/* Route for Register (Sign up) page */}
              <Route path="/register" element={<Register />} />
              
            </Route>
          </Routes>

        </TaskContext.Provider>
      </TokenContext.Provider>

    </BrowserRouter>
  );
}

// Export the App component so it can be used in index.js
export default App;

// Let's break down this line completely, word by word:

// js
// Copy code
// const [tasks, dispatch] = useReducer(taskReducer, []);
// ✅ 1. const
// Declares a constant variable — it cannot be reassigned.

// But note: the values inside (like in tasks) can change (because arrays and objects are reference types).

// ✅ 2. [tasks, dispatch]
// This is array destructuring — it's how useReducer returns two values:

// Value	What it means
// tasks	Current state (i.e., the current array of tasks)
// dispatch	Function to send actions that change tasks

// So if your reducer is like a switch case, dispatch() is how you "send an action" to it.

// ✅ 3. useReducer(...)
// A React Hook used for complex state management.

// Similar to useState, but better for situations with multiple update types or complex logic.

// Syntax:

// js
// Copy code
// const [state, dispatch] = useReducer(reducerFunction, initialValue);
// In your case:

// reducerFunction = taskReducer

// initialValue = [] (empty task list)

// ✅ 4. taskReducer
// This is a reducer function you wrote.

// Its job:
// ➡️ Based on the "action type" you dispatch, it decides how to update the task state.

// Example of what taskReducer handles:

// js
// Copy code
// dispatch({ type: "ADD_TASK", title: "Buy milk", description: "From grocery" });
// This will run this inside the reducer:

// js
// Copy code
// case "ADD_TASK":
//   return [...tasks, { title, description, completed: false }];
// ✅ 5. []
// This is the initial value of your tasks state.

// Means: when the app starts, tasks = [] (empty list).

// 🔁 Final Meaning
// You're saying:

// "I want to manage a list of tasks (tasks) using a reducer (taskReducer), starting from an empty array ([]). When I want to update it, I'll use the dispatch function."

// ⚡ Example in Action
// Suppose you want to add a task:

// js
// Copy code
// dispatch({
//   type: "ADD_TASK",
//   title: "Finish project",
//   description: "Complete frontend by Sunday"
// });
// Inside taskReducer, this happens:

// js
// Copy code
// case "ADD_TASK":
//   return [...tasks, {
//     title: action.title,
//     description: action.description,
//     completed: false
//   }];
// Now the tasks array has one new task in it.