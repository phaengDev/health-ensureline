import React from 'react'
import { Link } from 'react-router-dom'
const ErrorPage: React.FC = function () {
  return (
    <div id="app" className="app">
      <div className="error">
        <div className="error-code">404</div>
        <div className="error-content">
          <div className="error-message">ພວກເຮົາບໍ່ສາມາດຊອກຫາໄດ້...</div>
          <div className="error-desc mb-4 fs-5">
            ບໍ່ພົບໜ້າທີ່ທ່ານຊອກຫາ<br />
            ບາງທີຫນ້າເຫຼົ່ານີ້ຈະຊ່ວຍໃຫ້ທ່ານຊອກຫາສິ່ງທີ່ທ່ານກໍາລັງຊອກຫາ.
          </div>
          <div>
            <Link to="/" className="btn btn-success px-3"><i className="fa-solid fa-arrow-left"></i> ກັບໄປທີ່ໜ້າຫຼັກ</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ErrorPage;