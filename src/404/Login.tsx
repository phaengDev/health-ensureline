import React,{ useState} from 'react';
import { Loader } from 'rsuite';
import axios from 'axios';
import { CONFIG } from '../config/configApi';
import { Notific} from '../utils/Notification';
const Login: React.FC =  () =>{
const  api=CONFIG.URLAPI;
  const [loading, setLoading] = useState(false);
  const [values, setValues] = useState({
    login_email: "",
    login_password: "",
  });
  const handleChange = (name: string, value: string) => {
    setValues({ ...values, [name]: value });
  }
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post(`${api}/user/login`, values);
      const data=res.data.user;
      if(res.status === 200){
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('userId', data.userId);
        localStorage.setItem('companyId', data.companyId);
        localStorage.setItem('userName', data.userName);
        localStorage.setItem('login_email', data.login_email);
        window.location.href = `/home`;
      }
    } catch (error) {
      console.log(error);
      Notific.error('ຊື່ ແລະ ຫັດຜ່ານບໍ່ຖຶກຕ້ອງ');
    }
    setLoading(false);
  }
const [showPassword, setShowPassword] = useState(false);

  return (
    <div id="app" className="app">
    <div className="login login-v2 fw-bold">
      <div className="login-cover">
        <div
          className="login-cover-img"
          style={{backgroundImage: "url(../assets/img/login-bg/24823.jpg)", }} data-id="login-cover-image" ></div>
        <div className="login-cover-bg"></div>
      </div>
      <div className="login-container  bg-white text-dark rounded-3 py-3 pb-4">
        <div className="text-center">
          <img src="../assets/img/icon/login.png" className="navbar-logo bg-white rounded-3 w-40" />
        </div>
        <div className="login-header">
          <div className="brand">
            <div className="d-flex align-items-center text-dark">
              <img src="../../assets/img/logo/login.webp" className='w-15'/> ຍິນດີຕ້ອນຮັບ
            </div>
            <small>ນຳໃຊ້ລະບົບ ຈັດການຂໍ້ມູນປະກັນໄພ</small>
          </div>
          <div className="icon">
            <i className="fa-solid fa-arrow-right-to-bracket text-red" />
          </div>
        </div>
        <div className="login-content">
          <form  onSubmit={handleSubmit}>
            <div className="form-floating mb-20px">
              <input
                type="text" 
                onChange={(e) => handleChange('login_email', e.target.value)}
                className="form-control fs-16px h-45px border-blue"
                placeholder="Email Address"
                required
              />
              <label htmlFor="email"
                className="d-flex align-items-center text-gray-600 fs-13px"
              >Email Address</label>
            </div>
            <div className="form-floating mb-20px">
              <input
              type={showPassword ? "text" : "password"}
                onChange={(e) => handleChange('login_password', e.target.value)}
                className="form-control fs-16px h-45px border-blue"
                placeholder="Password" required />
              <label htmlFor="Password"
                className="d-flex align-items-center text-gray-600 fs-13px">Password</label>
            </div>
          <div className="form-check mb-20px">
  <input
    className="form-check-input border-blue"
    type="checkbox"
    checked={showPassword}
    onChange={(e) => setShowPassword(e.target.checked)}
  />
  <label className="form-check-label fs-13px text-gray-500">
    ສະແດງລະຫັດຜ່ານ
  </label>
</div>
            <div className="mb-20px">
              <button
                type="submit"
                className="btn btn-red d-block w-100 h-45px btn-lg"
              >
               ເຂົ້າສູ່ລະບົບ
              </button>
            </div>
            <div className="text-gray-500">
              ລະບົບ ປະກັນໄພສຸຂະພາບ
              <span className='ms-5'>V 1.0</span>

            </div>
          </form>
        </div>
        {loading && (
          <Loader size='lg' backdrop content="ກຳລັງກວດສອບຂໍ້ມູນ..." vertical />
        )}
        
      </div>
    </div>
  </div>
  )
}

export default Login