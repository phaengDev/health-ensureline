
import React, { useEffect, useState } from 'react'
import { CONFIG, IMAGE } from '../config/configApi';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Placeholder } from 'rsuite';
import moment from 'moment';
import { Notific } from '../utils/Notification';
import { useCompanyIn } from '../config/SelectOption';
import { useTranslation } from "react-i18next";
import "../i18n/i18n"

const Header: React.FC = () => {
	const api = CONFIG.URLAPI;
	const url = IMAGE.URL;
	const { t, i18n } = useTranslation();

	const userEmail = localStorage.getItem('userName');
	const companyId = localStorage.getItem('companyId');
	const company = useCompanyIn(companyId);
	const handleLogout = () => {
		Notific.confirm('ທ່ານຕ້ອງການອອກຈາກລະບົບແມ່ນບໍ່?', () => {
			localStorage.clear();
			window.location.href = '/login';
		})
	}


	// const [language, setLanguage] = React.useState("la");
	const changeLanguage = (lang: "la" | "en") => {
		i18n.changeLanguage(lang);
		// setLanguage(lang);
		localStorage.setItem("lang", lang);
	};
	const savedLang = localStorage.getItem("lang") || "la";

	const [search, setSearch] = useState<any>({
		startDate: null,
		endDate: null,
		companyId: companyId,
		companybuyId: null,
		lavelId: null,
		statusId: null,
		hospitalId: null,
		typeIpdId: null,
		status_check: 1
	});
	const [itemUses, setItemUses] = useState<any[]>([]);
	const currentPage = 1;
	const itemsPerPage = 10;
	const skip = ((currentPage - 1) * itemsPerPage);
	const [totalItems, setTotalItems] = useState(0);
	const [isLoading, setIsLoading] = useState(true);
	const fetchData = async () => {
		setIsLoading(true);
		try {
			const response = await axios.post(`${api}/treatment/new?skip=${skip}&limit=${itemsPerPage}`, search);
			const jsonData = await response.data;
			setItemUses(jsonData.data);
			setTotalItems(jsonData.total);
		} catch (error) {
			console.error('Error fetching data:', error);
		} finally {
			setIsLoading(false);
		}
	};
	useEffect(() => {
		fetchData();
		setSearch({ ...search, companyId: companyId });
	}, []);

	return (
		<div id="header" className="app-header">
			<div className="navbar-header">
				<a href="/home" className="navbar-brand text-white"><img src={company?.com_logo ? `${url}/company/${company?.com_logo}` : `../assets/img/logo/ensurenlin.jpeg`} className="navbar-logo bg-white rounded-3" /> <b className="me-3px">Health</b> Insurance  </a>
				<button type="button" className="navbar-mobile-toggler" data-toggle="app-sidebar-mobile">
					<span className="icon-bar"></span>
					<span className="icon-bar"></span>
					<span className="icon-bar"></span>
				</button>
			</div>
			<div className="navbar-nav">
				<div className="navbar-item dropdown">
					<a href="#" data-bs-toggle="dropdown" className="navbar-link dropdown-toggle icon">
						<i className="fa fa-bell fs-2 text-white"></i>
						<span className="badge">{totalItems > 9 ? '9+' : totalItems}</span>
					</a>
					<div className="dropdown-menu media-list dropdown-menu-end">
						<div className="dropdown-header fs-5">{t("New chemical shipment list")} ({totalItems}) {t("entries")}</div>
						{isLoading ? (
							<>
								<Placeholder.Paragraph graph="circle" active />
								<br />
								<Placeholder.Paragraph graph="circle" active />
								<br />
								<Placeholder.Paragraph graph="circle" active />
								<br />
								<Placeholder.Paragraph graph="circle" active />
							</>
						) :
							itemUses.map((item: any) => (
								<Link to={`treat-new`} className="dropdown-item media">
									<div className="media-left">
										<img src={`${item.status_hospital === 2 ? '../assets/img/logo/hospital.png' : `${url}/hospital/${item.use_hospital?.hos_logo}`}`} className="media-object" alt="" />
									</div>
									<div className="media-body">
										<h6 className="media-heading">{t("Hospital Name")}: {item.status_hospital === 2 ? item.hospital_name : item.use_hospital?.hos_name}</h6>
										<p className="fs-14px">{t("Type of Coverage")}:{item.use_ipd.type_ipd_name}</p>
										<div className="text-muted fs-14px">{t("Date")}: {moment(item.create_date).format('DD/MM/YYYY')}</div>
									</div>
								</Link>
							))}
						<div className="dropdown-footer text-center">
							<Link to={`treat-new`} className="text-decoration-none">View more</Link>
						</div>
					</div>
				</div>
				<div className="navbar-item dropdown text-white">
					<a href="#" className="navbar-link dropdown-toggle text-white" data-bs-toggle="dropdown">
						{savedLang === 'la' ? <>
							<span className="fi fi-la" title="la" /> <span className="d-none d-sm-inline ms-1">LA</span>
						</> : <>
							<span className="fi fi-us" title="us" /> <span className="d-none d-sm-inline ms-1">EN</span>
						</>
						}
					</a>
					<div className="dropdown-menu dropdown-menu-end">
						<a href="javascript:;" onClick={() => changeLanguage('en')} className="dropdown-item"><span className="fi fi-us me-2" title="us"></span> English</a>
						<a href="javascript:;" onClick={() => changeLanguage('la')} className="dropdown-item"><span className="fi fi-la me-2" title="la"></span> Laos</a>
					</div>
				</div>
				<div className="navbar-item navbar-user ">
					<a href="javascript:void(0)" className="navbar-link d-flex align-items-center">
						<img src="../assets/img/icon/icon-user.jpg" alt="" />
						<span>
							<span className="d-none d-md-inline fw-bold fs-16px text-white">{userEmail}</span>
						</span>
					</a>
				</div>
				<div className="navbar-item navbar-user ">
					<a href="javascript:void(0)" onClick={handleLogout} className="navbar-link  d-flex align-items-center">
						<i className="fa-solid fa-power-off fs-2 text-white"></i>
					</a>
				</div>
			</div>

			{/* {open && <FormCancle open={open} onClose={() => setOpen(false)} data={data}  />} */}
		</div>
	)
}
export default Header