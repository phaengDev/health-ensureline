import React, { useState, useEffect } from 'react';
import { Grid, Row, Col, Input, InputGroup, InputPicker, HStack, Placeholder, Loader, SelectPicker, Button, DatePicker } from 'rsuite';
import { Link } from 'react-router-dom';
import { CONFIG } from '../../config/configApi';
import { usePage, useStatus, useLavel, useCompanybuy } from '../../config/SelectOption';
// import { Notific } from '../../utils/Notification';
import axios from 'axios';
import NextPages from '../../utils/NextPages';
import moment from 'moment';
import { useTranslation } from "react-i18next";
import '../../i18n/i18n';
const InsuranceAll: React.FC = () => {
  const api = CONFIG.URLAPI;
  const companyId = localStorage.getItem('companyId');
  const { t } = useTranslation();

  const [values, setValue] = useState<any>({
    start_date: new Date(),
    end_date: new Date(),
    companyId: companyId,
    customerbyId: '',
    lavelId: '',
    statusId: '',
  });
  const [itemInsurance, setItemInsurance] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(100);
  const skips = ((currentPage - 1) * itemsPerPage);
  const [totalItems, setTotalItems] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [dataFilter, setDataFilter] = useState<any[]>([]);
  const fetchInsurance = async () => {
    setIsLoading(true);
    try {
      const response = await axios.post(`${api}/insurance?skip=${skips}&limit=${itemsPerPage}`, values);
      const jsonData = await response.data;
      setItemInsurance(jsonData.data);
      setDataFilter(jsonData.data);
      setTotalItems(jsonData.total);
    } catch (error) {
      console.error('Error fetching agent data:', error);
    } finally {
      setIsLoading(false);
    }
  };
  const handleFilter = (searchTerm: string) => {
    const lowercasedTerm = searchTerm.toLowerCase(); // Convert to lowercase here
    setItemInsurance(
      dataFilter.filter(n =>
        n.contract_number.toLowerCase().includes(lowercasedTerm)
      )
    );
  };

  const pages = usePage(totalItems)
  const handleChange = (name: keyof any, value: string | number | Date | null) => {
    setValue({ ...values, [name]: value });
  }

  const company = useCompanybuy(companyId);
  const lavel = useLavel(values.customerbyId);
  const itemStatus = useStatus();


  useEffect(() => {
    fetchInsurance();
  }, [currentPage, itemsPerPage]);
  return (
    <div id="content" className="app-content bg-component h-100">
      <ol className="breadcrumb float-xl-end fs-5">
        <li className="breadcrumb-item"><Link to="/">{t("Home")} </Link></li>
        <li className="breadcrumb-item active">{t("Form elements")}</li>
      </ol>
      <h1 className="page-header fs-3">{t("Report Insured Person")}</h1>
      <Grid fluid>
        <Row className="show-grid mb-3">
          <Col xs={24} sm={12} lg={8} className='mb-2'>
            <Row className="show-grid">
              <Col xs={12} sm={12} lg={12}>
                <label htmlFor="" className="form-label fs-bold">{t("Date")}</label>
                <DatePicker oneTap block value={values.start_date} onChange={(value) => handleChange('start_date', value)} format="dd/MM/yyyy" placeholder={t("Date")} />
              </Col>
              <Col xs={12} sm={12} lg={12}>
                <label htmlFor="" className="form-label fs-bold">{t("To Date")}</label>
                <DatePicker oneTap block value={values.end_date} format="dd/MM/yyyy" onChange={(value) => handleChange('end_date', value)} placeholder={t("To Date")} />
              </Col>
            </Row>
          </Col>

          <Col xs={12} sm={12} lg={6} className='mb-2'>
            <label htmlFor="" className="form-label fs-bold">{t("Clients name")}</label>
            <SelectPicker data={company} value={values.customerbyId} onChange={(value) => handleChange('customerbyId', value)} block placeholder={t("Clients name")} />
          </Col>
          <Col xs={12} sm={8} lg={4} className='mb-2'>
            <label htmlFor="" className="form-label fs-bold">{t("Plan")}</label>
            <SelectPicker data={lavel} value={values.lavelId} onChange={(value) => handleChange('lavelId', value)} block placeholder={t("Plan")} />
          </Col>
          <Col xs={16} sm={8} lg={4} className='mb-2'>
            <label htmlFor="" className="form-label fs-bold">{t("Status")}</label>
            <InputPicker data={itemStatus} value={values.statusId} onChange={(value) => handleChange('statusId', value)} block placeholder={t("Status")} />
          </Col>
          <Col xs={6} sm={4} lg={2} className='mb-2'>
            <Button color='red' appearance='primary' className='mt-4' onClick={fetchInsurance}> <i className="fas fa-search"></i> {t("Search")}</Button>
          </Col>
        </Row>
        <Row className="show-grid">
          <Col xs={6} sm={4} lg={3}>
            <HStack>
              <label>{t("Display")}</label>
              <InputPicker data={pages} value={itemsPerPage} onChange={(value) => setItemsPerPage(value)} block placeholder="page" />
            </HStack>
          </Col>
          <Col xs={14} sm={8} lg={6} xsPush={4} smPush={12} lgPush={15}>
            <InputGroup inside>
              <InputGroup.Addon>
                <i className="fa-solid fa-magnifying-glass"></i>
              </InputGroup.Addon>
              <Input onChange={(e) => handleFilter(e)} placeholder="ຄົນຫາ" />
            </InputGroup>
          </Col>
        </Row>
      </Grid>
      <div className="table-responsive mt-2">
        <table className={`table ${!isLoading && 'table-striped table-hover'} table-bordered  text-nowrap`}>
          <thead>
            <tr>
              <th className='text-center w-5'>{t("No")}</th>
              <th>{t("Contract")}</th>
              <th className='text-center'>{t("Start date")}</th>
              <th className='text-center'>{t("End date")}</th>
              <th>{t("Insured Persons Name")}</th>
              <th className='text-center'>{t("Status")}</th>
              <th className='text-center'>{t("Policy No")}</th>
              {/* <th>ເບີໂທສັບ</th>
              <th className='text-center' colSpan={3}>ທີຢູ່ປະຈຸບັນ</th> */}
              <th>{t("Clients name")}</th>
              <th>{t("Plan")}</th>
              <th>{t("Status")}</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={14} className='text-center'>
                  <Placeholder.Grid rows={5} columns={6} active />
                  <Loader size='lg' content={t("Loading")} vertical />
                </td>
              </tr>
            ) : (
              itemInsurance.length > 0 ? (
                itemInsurance.map((item, index: number) => (
                  <tr>
                    <td className='text-center'>{skips + index + 1}</td>
                    <td>{item.contract_number}</td>
                    <td>{moment(item.contract_satart_date).format('DD/MM/YYYY')}</td>
                    <td>{moment(item.contract_end_date).format('DD/MM/YYYY')}</td>
                    <td>{item.employ.first_name} {item.employ.last_name}</td>
                    <td>{item.status.status_name}</td>
                    <td>{item.id_contract}</td>
                    {/* <td className='text-center'>{item.customer.mobile_tel}</td>
                    <td>{item.employ.village_name}</td>
                    <td>{item.employ.empl_dis.district_name}</td>
                    <td>{item.employ.empl_pv.porvince_name}</td> */}
                    <td>{item.customer.in_com_name}</td>
                    <td>{item.in_lavel.lavel_name}</td>
                  <td className='text-center'> {item.status_check==='1' ?'ທົ່ວໄປ':item.status_check==='2' ?'ຄົນເຂົ້າເພີ່ມ':'ປ່ຽນແທນ' }</td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan={14} className='text-center text-danger'>===== {t("DataFound")} =====</td></tr>
              )
            )}
          </tbody>
        </table>
      </div>
      <NextPages dataTotal={totalItems} itemsPerPage={itemsPerPage} currentPage={currentPage} setCurrentPage={setCurrentPage} />


      {/* {open && <FormProduct open={open} onClose={() => setOpen(false)} data={data} reSponse={setResponse} />} */}

    </div>
  )
}

export default InsuranceAll