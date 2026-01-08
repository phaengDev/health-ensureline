import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import { Grid, Row, Col, Badge, Input, InputPicker, InputGroup, Tag, HStack, SelectPicker, Button, Placeholder, Loader, DatePicker } from 'rsuite';

import { CONFIG } from '../../config/configApi';
import { usePage,useCompanybuy,useLavel,useTypeIpd,} from '../../config/SelectOption';
import NextPages from '../../utils/NextPages';
import axios from 'axios';
import moment from 'moment';
import numeral from 'numeral';
import ViewUseTreatment from '../Views/viewUseTreatment';
import { useTranslation } from "react-i18next";
import '../../i18n/i18n';
const ReportTreatment: React.FC = () => {
    const api = CONFIG.URLAPI;
    const companyId = localStorage.getItem('companyId');
    const { t } = useTranslation();

    const [search, setSearch] = useState<any>({
        startDate: new Date(),
        endDate: new Date(),
        companyId: companyId,
        companybuyId: null,
        lavelId: null,
        statusId: null,
        hospitalId: null,
        typeIpdId: null,
        status_hospital:2
    });

    const company = useCompanybuy(companyId);
    const lavel = useLavel(search.companybuyId);
    const types = useTypeIpd();
    const handleSearch = (name: keyof any, value: string | number | null | Date) => {
        setSearch({ ...search, [name]: value });
    }

    const [itemUses, setItemUses] = useState<any[]>([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(100);
    const skip = ((currentPage - 1) * itemsPerPage);
    const [totalItems, setTotalItems] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const [dataFilter, setDataFilter] = useState<any[]>([]);
    const fetchData = async () => {
        setIsLoading(true);
        try {
            const response = await axios.post(`${api}/treatment/report?skip=${skip}&limit=${itemsPerPage}`, search);
            const jsonData = await response.data;
            setDataFilter(jsonData.data);
            setItemUses(jsonData.data);
            setTotalItems(jsonData.total);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setIsLoading(false);
        }
    };
    const pages = usePage(totalItems);
    const handleFilter = (searchTerm: string) => {
        const lowercasedTerm = searchTerm.toLowerCase(); // Convert to lowercase here
        setItemUses(
            dataFilter.filter(n =>
                n.billno.toLowerCase().includes(lowercasedTerm)||
                n.hospital_name.toLowerCase().includes(lowercasedTerm)

            )
        );
    };



    useEffect(() => {
        fetchData();
    }, []);

    const [openView, setOpenView] = useState(false);
    const [dataView, setDataView] = useState<any>(null);
const ViewBill = (id: any) => {
  const encodedId = btoa(id); // Encode the ID using Base64
  setDataView(encodedId);
  setOpenView(true);
};


    const [hoveredContract, setHoveredContract] = useState<string | null>(null);
    const handleHover = (uuidUser: string) => {
        setHoveredContract(uuidUser);
    };
    const handleHoverLeave = () => {
        setHoveredContract(null);
    };

    const total = itemUses.reduce(
        (acc, item) => {
            const customPay= parseFloat(item.total_money_exclude) + parseFloat(item.total_money_excess);

            acc.total_medical_expenses += parseFloat(item.total_medical_expenses) || 0;
            acc.total_money_exclude += parseFloat(item.total_money_exclude) || 0;
            acc.total_money_excess += parseFloat(item.total_money_excess) || 0;
            acc.customtoPay += customPay;
            acc.total_expenses_payable += parseFloat(item.total_expenses_payable) || 0;
            return acc;
        },
        { total_medical_expenses: 0, total_money_exclude: 0, total_money_excess: 0, customtoPay: 0, total_expenses_payable: 0, }
    );
    return (
        <div id="content" className="app-content bg-component h-100">
            <ol className="breadcrumb float-end fs-5">
                <li className="breadcrumb-item"><Link to="/">{t("Home")}</Link></li>
                <li className="breadcrumb-item active">{t("Report Claim")}</li>
            </ol>
            <h1 className="page-header">{t("Report Claim")}</h1>
            <Grid fluid>
                <Row className="show-grid ">
                    <Col xs={24} lg={8} className='mb-2'>
                        <Row>
                            <Col xs={12} lg={12}>
                                <label htmlFor="" className="form-label fs-bold">{t("Date")}</label>
                                <DatePicker oneTap format='dd/MM/yyyy' value={search.startDate} onChange={(value) => { handleSearch('startDate', value) }} placeholder='date' block />
                            </Col>
                            <Col xs={12} lg={12}>
                                <label htmlFor="" className="form-label fs-bold">{t("To Date")}</label>
                                <DatePicker oneTap format='dd/MM/yyyy' value={search.endDate} onChange={(value) => { handleSearch('endDate', value) }} placeholder='date' block />
                            </Col>
                        </Row>
                    </Col>

                    <Col xs={12} lg={6} className='mb-2'>
                        <label htmlFor="" className="form-label fs-bold">{t("Clients name")}</label>
                        <SelectPicker data={company} value={search.companybuyId} onChange={e => handleSearch('companybuyId', e)} block placeholder="ສາຂາ" />
                    </Col>
                    <Col xs={12} lg={4} className='mb-2'>
                        <label htmlFor="" className="form-label fs-bold">{t("Plan")}</label>
                        <SelectPicker data={lavel} value={search.lavelId} onChange={(value) => { handleSearch('lavelId', value) }} placeholder={t("Plan")} block />
                    </Col>
                    <Col xs={12} lg={4} className='mb-2'>
                        <label htmlFor="" className="form-label fs-bold">{t("Type of Coverage")}</label>
                        <SelectPicker data={types} value={search.typeIpdId} onChange={(value) => { handleSearch('typeIpdId', value) }} placeholder={t("Type of Coverage")} block />
                    </Col>
                    <Col xs={4} lg={2}>
                        <Button appearance="primary" color="red" className='mt-4' onClick={fetchData} >
                            <i className="fa-solid fa-search"></i> {t("Search")}
                        </Button>
                    </Col>
                </Row>
                <Row className="show-grid">
                    <Col xs={6} lg={4}>
                        <HStack>
                            <label>{t("Display")}</label>
                            <InputPicker data={pages} value={itemsPerPage} onChange={(value) => setItemsPerPage(value)} block />
                            <label>{t("items")}</label>
                        </HStack>
                    </Col>
                    <Col xs={12} xsPush={6} lg={6} lgPush={14}>
                        <InputGroup inside>
                            <InputGroup.Addon><i className="fas fa-search" /></InputGroup.Addon>
                            <Input onChange={handleFilter} placeholder="ຄົ້ນຫາ..." />
                        </InputGroup>
                    </Col>
                </Row>
            </Grid>
            <div className="table-responsive mt-2">
                <table className="table table-striped table-bordered table-hover text-nowrap">
                    <thead>
                        <tr>
                            <th className='text-center'>{t("No")}</th>
                            <th className='text-center'>{t("Date")}</th>
                            <th className='text-center'>{t("Policy No")}</th>
                            <th>{t("Insureds Name")}</th>
                            <th className='text-center'>{t("Status")}</th>
                            {/* <th className='text-center'>ID</th> */}
                            <th className='text-end'>{t("Medical Expense")}</th>
                            <th className='text-end'>{t("Exception")}</th>
                            <th className='text-end'>{t("Exceed")}</th>
                            <th className='text-end'>{t("Total expense")}</th>
                            <th className='text-end'>{t("Insurance cover")}</th>
                            <th>{t("Clients name")}</th>
                            <th>{t("Type of Coverage")}</th>
                            <th>{t("Hospital Name")}</th>
                            <th>{t("Status Payment")}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {isLoading ? <tr>
                            <td colSpan={15} className='text-center'>
                                <Placeholder.Grid rows={5} columns={6} active />
                                <Loader vertical size='lg' content={t("Loading")} />
                            </td>
                        </tr>
                            : itemUses.length > 0 ?
                                itemUses.map((item: any, index: number) => (
                                    <tr key={index}>
                                        <td className='text-center'>{skip + index + 1}</td>
                                        <td className='text-center'>
                                            {moment(item.create_date).format('DD/MM/YYYY')}
                                        </td>
                                        <td className='text-center' onMouseEnter={() => handleHover(String(index))} onMouseLeave={handleHoverLeave}>
                                            {hoveredContract === String(index) ? (
                                                <Tag color="orange" role='button' onClick={() => { ViewBill(item.treatment_tital_id) }}>
                                                    {item.contract.contract_number}
                                                </Tag>
                                            ) : (
                                                item.contract.contract_number)
                                            }  </td>
                                        <td>{item.contract.employ.first_name + ' ' + item.contract.employ.last_name}</td>
                                        <td className='text-center'>{item.contract.status.status_name}</td>
                                        {/* <td className='text-center'>{item.contract.id_contract}</td> */}
                                        <td className='text-end'>{numeral(item.total_medical_expenses).format('0,0') + ' ₭'}</td>
                                        <td className='text-end'>{numeral(item.total_money_exclude).format('0,0') + ' ₭'}</td>
                                        <td className='text-end'>{numeral(item.total_money_excess).format('0,0') + ' ₭'}</td>
                                        <td className='text-end'>{numeral(parseFloat(item.total_money_exclude) + parseFloat(item.total_money_excess)).format('0,0') + ' ₭'}</td>
                                        <td className='text-end'>{numeral(item.total_expenses_payable).format('0,0') + ' ₭'}</td>
                                        <td>{item.use_company.in_com_name}</td>
                                        <td>{item.use_ipd.type_ipd_name}</td>
                                        <td>{item.status_hospital===2 ?item.hospital_name : item.use_hospital?.hos_name}</td>
                                        <td className='py-1 text-center'>{item.status_chem_oac===1? (<> <Badge color="red" /> {t("Arrears of payment")}</>):
                                        (<><Badge color="green" /> {t("Paid")}
                                        <div className='text-green mt-n2'>{moment(item.date_chem_oac).format('DD/MM/YYYY')}</div>
                                        </>)}</td>
                                    </tr>
                                )) :
                                <tr>
                                    <td colSpan={15} className='text-center text-danger'>===== {t("DataFound")} =====</td>
                                </tr>
                        }
                    </tbody>
                    {itemUses.length > 0 && (
                        <tfoot>
                            <tr className='fs-bold'>
                                <td colSpan={6} className='text-end fs-bold'>{t("Total Claim")}</td>
                                <td className='fs-bold text-end'>{numeral(total.total_medical_expenses).format('0,0') + ' ₭'}</td>
                                <td className='fs-bold text-end'>{numeral(total.total_money_exclude).format('0,0') + ' ₭'}</td>
                                <td className='fs-bold text-end'>{numeral(total.total_money_excess).format('0,0') + ' ₭'}</td>
                                <td className='fs-bold text-end'>{numeral(total.customtoPay).format('0,0') + ' ₭'}</td>
                                <td className='fs-bold text-end'>{numeral(total.total_expenses_payable).format('0,0') + ' ₭'}</td>
                                <td colSpan={4}></td>

                            </tr>
                        </tfoot>
                    )}
                </table>
            </div>
            <NextPages dataTotal={totalItems} itemsPerPage={itemsPerPage} currentPage={currentPage} setCurrentPage={setCurrentPage} />

            {openView && (
                <ViewUseTreatment
                    open={openView}
                    onClose={()=>setOpenView(false)}
                    id={dataView}
                />
            )}
        </div>
    )
}

export default ReportTreatment