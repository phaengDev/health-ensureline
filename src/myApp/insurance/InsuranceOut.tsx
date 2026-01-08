import React, { useState, useEffect } from 'react';
import { Grid, Row, Col, Input, InputGroup, InputPicker, HStack, Placeholder, Loader, SelectPicker, Button, DatePicker } from 'rsuite';
import { Link } from 'react-router-dom';
import { CONFIG } from '../../config/configApi';
import axios from 'axios';
import { usePage, useStatus, useLavel, useCompanybuy } from '../../config/SelectOption';
import NextPages from '../../utils/NextPages';
import { useTranslation } from "react-i18next";
import '../../i18n/i18n';
import moment from 'moment';
const InsuranceOut: React.FC = () => {
    const api = CONFIG.URLAPI;
    const companyId = localStorage.getItem('companyId');
    const { t } = useTranslation();

    const [values, setValues] = useState<any>({
        companyId: companyId,
        customerbyId: '',
        lavelId: '',
        statusId: '',
        start_date: null,
        end_date: null,
    });

    const company = useCompanybuy(companyId);
    const lavel = useLavel(values.customerbyId);
    const itemStatus = useStatus();

    const [itemInsurance, setItemInsurance] = useState<any[]>([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(100);
    const skips = ((currentPage - 1) * itemsPerPage);
    const [totalItems, setTotalItems] = useState(0);
    const [isLoading, setIsLoading] = useState(false);
    const [dataFilter, setDataFilter] = useState<any[]>([]);

    const fetchInsurance = async () => {
        setIsLoading(true);
        try {
            const response = await axios.post(`${api}/insurance/out?skip=${skips}&limit=${itemsPerPage}`, values);
            const jsonData = await response.data;
            setItemInsurance(jsonData.data);
            setDataFilter(jsonData.data);
            setTotalItems(jsonData.total);
        } catch (error) {
            console.error('Error fetching agent data:', error);
        } finally {
            setIsLoading(false);
        }
    }
    const handleFilter = (searchTerm: string) => {
        const lowercasedTerm = searchTerm.toLowerCase(); // Convert to lowercase here
        setItemInsurance(
            dataFilter.filter(n =>
                n.contract_number.toLowerCase().includes(lowercasedTerm)
            )
        );
    };

    const pages = usePage(totalItems)
    useEffect(() => {
        fetchInsurance();
    }, [currentPage, itemsPerPage]);


    return (
        <div className='app-content bg-component h-100'>
            <ol className="breadcrumb float-end fs-5">
                <li className="breadcrumb-item"><Link to="/hoem">{t("Home")}</Link></li>
                <li className="breadcrumb-item active">{t("Form elements")}</li>
            </ol>
            <h1 className="page-header fs-3">{t("Reports Resigned Insured Person")}</h1>
            <Grid fluid>
                <Row className="show-grid mb-3">
                    <Col xs={12} sm={12} lg={8} className='mb-2'>
                        <Row>
                            <Col xs={12} sm={12} lg={12} className='mb-2'>
                                <label htmlFor="" className="form-label fs-bold">{t("Date")}</label>
                                <DatePicker oneTap format='dd/MM/yyyy' value={values.start_date} onChange={(value) => setValues({ ...values, start_date: value })} />
                            </Col>
                            <Col xs={12} sm={12} lg={12} className='mb-2'>
                                <label htmlFor="" className="form-label fs-bold">{t("To Date")}</label>
                                <DatePicker oneTap format='dd/MM/yyyy' value={values.end_date} onChange={(value) => setValues({ ...values, end_date: value })} />
                            </Col>
                        </Row>
                    </Col>
                    <Col xs={12} sm={12} lg={6} className='mb-2'>
                        <label htmlFor="" className="form-label fs-bold">{t("Clients name")}</label>
                        <SelectPicker data={company} value={values.customerbyId} onChange={(value) => setValues({ ...values, customerbyId: value })} block placeholder={t("Clients name")} />
                    </Col>
                    <Col xs={12} sm={8} lg={4} className='mb-2'>
                        <label htmlFor="" className="form-label fs-bold">{t("Plan")}</label>
                        <SelectPicker data={lavel} value={values.lavelId} onChange={(value) => setValues({ ...values, lavelId: value })} block placeholder={t("Plan")} />
                    </Col>
                    <Col xs={16} sm={8} lg={4} className='mb-2'>
                        <label htmlFor="" className="form-label fs-bold">{t("Status")}</label>
                        <InputPicker data={itemStatus} value={values.statusId} onChange={(value) => setValues({ ...values, statusId: value })} block placeholder={t("Status")} />
                    </Col>
                    <Col xs={8} sm={3} lg={2} className='mb-2'>
                        <Button appearance='primary' color='red' onClick={fetchInsurance} className='mt-4'>{t("Search")}</Button>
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
                <table className="table table-striped table-hover table-bordered text-nowrap">
                    <thead>
                        <tr>
                            <th className='text-center w-5'>{t("No")}</th>
                            <th className='text-center'>{t("Expired date")}</th>
                            <th>{t("Insured Persons Name")}</th>
                            {/* <th>{t("Phone")}</th>
                            <th>{t('Id')}</th> */}
                            <th>{t("CardCode")}</th>
                            <th className='text-center'>{t("Start date")}</th>
                            <th className='text-center'>{t("End date")}</th>
                            <th className='text-center'>{t("Status")}</th>
                            <th>{t("Clients name")}</th>
                            <th>{t("Plan")}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {isLoading ? (
                            <tr>
                                <td colSpan={13} className='text-center'>
                                    <Placeholder.Grid rows={5} columns={6} active />
                                    <Loader size="lg" content={t("Loading")} vertical />
                                </td>
                            </tr>
                        ) : (itemInsurance.length > 0 ?
                            itemInsurance.map((item: any, index: number) => (
                                <tr>
                                    <td className='text-center'>{skips + index + 1}</td>
                                    <td className='text-center'>{moment(item.date_in_out).format('DD/MM/YYYY')}</td>
                                    <td>{item.employ.first_name} {item.employ.last_name}</td>
                                    {/* <td>{item.mobile_tel}</td>
                                    <td>{item.id_contract}</td> */}
                                    <td>{item.contract_number}</td>
                                    <td className='text-center'>{moment(item.contract_satart_date).format('DD/MM/YYYY')}</td>
                                    <td className='text-center'>{moment(item.contract_end_date).format('DD/MM/YYYY')}</td>
                                    <td>{item.status.status_name}</td>
                                    <td>{item.customer.in_com_name}</td>
                                    <td>{item.in_lavel.lavel_name}</td>
                                </tr>
                            )) :
                            <tr><td colSpan={13} className='text-center text-danger'>===== {t("DataFound")} =====</td></tr>
                        )
                        }
                    </tbody>
                </table>
            </div>
            <NextPages dataTotal={totalItems} itemsPerPage={itemsPerPage} currentPage={currentPage} setCurrentPage={setCurrentPage} />
        </div>
    )
}

export default InsuranceOut