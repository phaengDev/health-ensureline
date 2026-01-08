import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from 'react-router-dom';
import AppContent from "./Router/index";
import Header from "./Layout/Header";
import Navbar from "./Layout/Navbar";
import axios from 'axios';
import { CONFIG } from "./config/configApi";
const App: React.FC = () => {
  const api = CONFIG.URLAPI;
  const location = useLocation();
  const pathName = location.pathname;
  const [path, setPath] = useState(pathName);
  const navigate = useNavigate();
  useEffect(() => {
    const checkTokenAndMakeRequest = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }
      try {
        const resp = await axios.post(`${api}/user/authen`, {}, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });
        if (resp.status !== 200) {
          navigate('/login');
        }
      } catch (error) {
        console.error('Error making the API request:', error);
        navigate('/login');
      }
    };
    checkTokenAndMakeRequest();
    setPath(pathName);
  }, [pathName, navigate])

  const isLoginPage = path === '/login' || path === '/404';
  const minified = path==='/report' || path==='/view' || path==='/report/track' || path==='/insurance/check' || path==='/treat-new' || path==='/treat-edit';
  return (
    <>
      {!isLoginPage ? (
        <div id="app" className={`app app-header-fixed app-sidebar-fixed ${minified && 'app-sidebar-minified app-content-full-height'}`}>
          <Header />
          <Navbar />
          <AppContent />
          <a href="javascript:;" className="btn btn-icon btn-circle btn-theme btn-scroll-to-top" data-toggle="scroll-to-top"><i className="fa fa-angle-up"></i></a>
        </div>

      ) : (
        <AppContent />
      )}
    </>
  )
}

export default App
