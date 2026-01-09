import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import menu from '../utils/Menu.json';
import { useCompanyIn } from '../config/SelectOption';
import { IMAGE } from '../config/configApi';
import { useTranslation } from 'react-i18next';

const Navbar: React.FC = () => {
  const url = IMAGE.URL;

  const { i18n } = useTranslation();
  const currentLang = i18n.language || 'la';

  const userName = localStorage.getItem('userName');
  const companyId = localStorage.getItem('companyId');
  const company = useCompanyIn(companyId);

  const location = useLocation();
  const [path, setPath] = useState<string>(location.pathname);

  useEffect(() => {
    setPath(location.pathname);
  }, [location, currentLang]);

  return (
    <>
      <div id="sidebar" className="app-sidebar" data-bs-theme="dark">
        <div className="app-sidebar-content" data-scrollbar="true" data-height="100%">
          <div className="menu">
            {/* Profile */}
            <div className="menu-profile">
              <a
                href="javascript:void(0)"
                className="menu-profile-link"
                data-toggle="app-sidebar-profile"
                data-target="#appSidebarProfileMenu"
              >
                <div className="menu-profile-cover with-shadow"></div>
                <div className="menu-profile-image">
                  <img
                    src={
                      company?.com_logo
                        ? `${url}/company/${company?.com_logo}`
                        : `../assets/img/logo/ensurenlin.jpeg`
                    }
                    alt="logo"
                  />
                </div>
                <div className="menu-profile-info">
                  <div className="d-flex align-items-center">
                    <div className="flex-grow-1">{company?.com_name}</div>
                  </div>
                  <small>{userName}</small>
                </div>
              </a>
            </div>

            <div className="menu-header">ເມນູ</div>

            {/* Menu list */}
            {menu.map((item, index) =>
              item.sts === 1 ? (
                <div
                  key={index}
                  className={`menu-item fs-14px ${path === `/${item.url}` ? 'active' : ''}`}
                >
                  <Link to={`/${item.url}`} className="menu-link fs-5" aria-current="page">
                    <div className="menu-icon">
                      <i className={item.icon}></i>
                    </div>
                    <div className="menu-text">
                      {currentLang === 'la' ? item.name : item.name_en}
                    </div>
                  </Link>
                </div>
              ) : (
                <div
                  key={index}
                  className={`menu-item has-sub fs-14px ${
                    item.children.some((sub) => path === `/${sub.parth}`) ? 'active' : ''
                  }`}
                >
                  <div role="button" className="menu-link fs-5">
                    <div className="menu-icon">
                      <i className={item.icon} />
                    </div>
                    <div className="menu-text">
                      {currentLang === 'la' ? item.name : item.name_en}
                    </div>
                    <div className="menu-caret"></div>
                  </div>
                  <div className="menu-submenu">
                    {item.children.map((val, subIndex) => (
                      <div
                        key={subIndex}
                        className={`menu-item ${path === `/${val.parth}` ? 'active' : ''}`}
                      >
                        <Link to={val.parth} className="menu-link">
                          <div className="menu-text">
                            {currentLang === 'la' ? val.sumName : val.sumName_en}
                          </div>
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              )
            )}

            {/* Collapse btn */}
            <div className="menu-item d-flex">
              <a
                href="javascript:void(0)"
                className="app-sidebar-minify-btn ms-auto d-flex align-items-center text-decoration-none"
                data-toggle="app-sidebar-minify"
              >
                <i className="fa fa-angle-double-left"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="app-sidebar-bg" data-bs-theme="dark"></div>
      <div className="app-sidebar-mobile-backdrop">
        <a
          href="javascript:void(0)"
          data-dismiss="app-sidebar-mobile"
          className="stretched-link"
        ></a>
      </div>
    </>
  );
};

export default Navbar;
