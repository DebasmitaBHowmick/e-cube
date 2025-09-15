
import {  useDispatch } from 'react-redux';
import './App.css';
import {Header, Footer}from './components/Layout/index';
import RouteComponent from './Routers/RouteComponent';
import { useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './Firebase/config';
import { setUser, clearUser } from './redux/authSlice';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {

const dispatch =useDispatch();

useEffect(()=> {
  const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        dispatch(setUser({
      id: auth.currentUser.uid,
      email: auth.currentUser.email,
      name:  auth.currentUser.displayName || "",
    })); // save user in Redux
      } else {
        dispatch(clearUser()); // ✅ clear if logged out
      }
    });

    return () => unsubscribe(); // cleanup listener
}, [dispatch])
  return (
    <div className="App dark:bg-slate-800">
      <Header/>
      <RouteComponent/>
      <ToastContainer autoClose={3000} closeOnClick="true"/>
      <Footer/>
    </div>
  );
}

export default App;
