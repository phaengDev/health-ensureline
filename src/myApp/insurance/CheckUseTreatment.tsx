
import React, { useState, useEffect } from 'react'
import { Grid, Row, Col, Input, InputGroup, HStack, InputPicker, Loader, Placeholder, Avatar, Tabs, VStack, Card } from 'rsuite';
import axios from 'axios';
import NextPages from '../../utils/NextPages';
import { CONFIG } from '../../config/configApi';
import { usePage } from '../../config/SelectOption';
// import { Notific } from '../../utils/Notification';
import SearchContrack from '../Views/SearchContrack';
import moment from 'moment';
import numeral from 'numeral';
import ManagementList from '../Views/ManagementList';
import ItemUseInsurance from '../Views/ItemUseInsurance';
import { useTranslation } from "react-i18next";
import '../../i18n/i18n';
const CheckUseTreatment: React.FC = () => {
    const api = CONFIG.URLAPI;
    // const companyId = localStorage.getItem('companyId');
    const { t } = useTranslation();
    const [open, setOpen] = useState(false);
    const [data, setData] = useState<any>('');
    // const handleNewForm = () => {
    //     setOpen(true);
    // }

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
            const response = await axios.get(`${api}/treatment/contract/${btoa(data?.contract_code)}?skip=${skip}&limit=${itemsPerPage}`,);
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
    const handleFilter = (searchTerm: string) => {
        const lowercasedTerm = searchTerm.toLowerCase(); // Convert to lowercase here
        setItemUses(
            dataFilter.filter(n =>
                n.billno.toLowerCase().includes(lowercasedTerm)
            )
        );
    };

    const pages = usePage(totalItems);
    //======================================
    const [dataList, setDataList] = useState<any>({
        constractId: '',
        lavelId: '',
        companyId: '',
    });

    useEffect(() => {
        if (data) {
            fetchData();
            setOpen(false);
            setDataList({
                constractId: data?.contract_code,
                lavelId: data?.level_code_fk,
                companyId: data?.companies_code_fk,
            });
        } else {
            setOpen(true);
        }

        fetchData();
    }, [data, itemsPerPage, currentPage]);

const handleTabSelect = (key: any) => {
  if ((key === "2" || key === "3") && data) {
    setDataList({
      constractId: data.contract_code,
      lavelId: data.level_code_fk,
      companyId: data.companies_code_fk,
    });
  }
};


    const total = itemUses.reduce(
        (acc, item) => {
            const customPay = parseFloat(item.total_money_exclude) + parseFloat(item.total_money_excess);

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
        <div className="app-content bg-component p-0 h-100">
            {data && (<>
                <Grid fluid>
                    <Row>
                        <Col xs={24} sm={12} md={9}>
                            <Card className='border-0'>
                                <Card.Body>
                                    <HStack>
                                        <Avatar size="xl" src="../src/assets/logo/ensurenlin.jpeg" />
                                        <VStack spacing={2} className='ms-2'>
                                            <div className='fs-bold'>{t("Insured Persons Name")} : {data?.employ?.first_name} {data?.employ?.last_name}  </div>
                                            <div className='fs-bold'>{t("Phone")} : <span className='fn-serif'> {data?.employ?.mobile_tel} </span></div>
                                            <div className='fs-bold'>{t("Address")} : {data?.employ?.village_name} {data?.employ?.empl_dis?.district_name} {data?.employ?.empl_pv?.porvince_name} </div>
                                            <div className='fs-bold'>{t("Status")} : {data?.status?.status_name} </div>
                                            <div className='fs-bold'>ID : <span className='fn-serif'>{data?.id_contract} </span></div>
                                        </VStack>
                                    </HStack>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col xs={24} sm={12} md={7}>
                            <Card className='border-0'>
                                <Card.Body>
                                    <VStack spacing={2}>
                                        <div className='fs-bold'>{t("CardCode")} : <span className='fn-serif'> {data?.contract_number} </span></div>
                                        <div className='fs-bold'>{t("Start date")} : <span className='fn-serif'> {moment(data?.contract_satart_date).format('DD/MM/YYYY')}</span> </div>
                                        <div className='fs-bold'>{t("End date")} : <span className='fn-serif'> {moment(data?.contract_end_date).format('DD/MM/YYYY')} </span></div>
                                        <div className='fs-bold'>{t("Plan")} : <span className='fn-serif'> {data?.in_lavel?.lavel_name} </span></div>
                                    </VStack>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col xs={24} sm={12} md={8}>
                            <Card className='border-0'>
                                <Card.Body>
                                    <VStack spacing={2}>
                                        <div className='fs-bold'>{t("Insurance company")} : {data?.company?.com_name} </div>
                                        <div className='fs-bold'>{t("Clients name")} : {data?.customer.in_com_name} </div>
                                        <div className='fs-bold'>{t("Phone")} : <span className='fn-serif'>{data?.customer.in_com_tel} </span></div>
                                    </VStack>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Grid>
                <hr className='border-red mt-2' />
                {/* </div> */}

                <div className="panel">
                    <div className="panel-body">
                        <Tabs defaultActiveKey="1" onSelect={(key: any) => handleTabSelect(key)} vertical appearance="subtle">
                            <Tabs.Tab eventKey="1" title={t("Rights usage information")}>
                                <Grid fluid className='mb-2'>
                                    <Row className="show-grid">
                                        <Col xs={6} lg={4}>
                                            <HStack>
                                                <label>{t("Display")}</label>
                                                <InputPicker data={pages} value={itemsPerPage} onChange={(value) => setItemsPerPage(value)} block />
                                                <label>{t("entries")}</label>
                                            </HStack>
                                        </Col>
                                        <Col xs={12} xsPush={6} lg={6} lgPush={14}>
                                            <InputGroup inside>
                                                <InputGroup.Addon><i className="fas fa-search" /></InputGroup.Addon>
                                                <Input onChange={handleFilter} placeholder={t("Search")} />
                                            </InputGroup>
                                        </Col>
                                    </Row>
                                </Grid>

                                <div className="table-responsive mt-2">
                                    <table className="table table-striped table-bordered table-hover text-nowrap">
                                        <thead>
                                            <tr>
                                                <th className='text-center'>{t('No')}</th>
                                                <th className='text-center'>{t("Treatment")}</th>
                                                <th>{t("Type of Coverage")}</th>
                                                <th>{t("Disease")}</th>
                                                <th className='text-end'>{t("Medical Expense")}</th>
                                                <th className='text-end'>{t("Exception")}</th>
                                                <th className='text-end'>{t("Exceed")}</th>
                                                <th className='text-end'>{t("Total expense")}</th>
                                                <th className='text-end'>{t("Insurance cover")}</th>
                                                <th>{t("Hospital Name")}</th>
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
                                                            <td>{item.use_ipd.type_ipd_name}</td>
                                                            <td>{item.disease_name}</td>
                                                            <td className='text-end'>{numeral(item.total_medical_expenses).format('0,0') + ' ₭'}</td>
                                                            <td className='text-end'>{numeral(item.total_money_exclude).format('0,0') + ' ₭'}</td>
                                                            <td className='text-end'>{numeral(item.total_money_excess).format('0,0') + ' ₭'}</td>
                                                            <td className='text-end'>{numeral(parseFloat(item.total_money_exclude) + parseFloat(item.total_money_excess)).format('0,0') + ' ₭'}</td>
                                                            <td className='text-end'>{numeral(item.total_expenses_payable).format('0,0') + ' ₭'}</td>
                                                            <td>{item.status_hospital === 2 ? item.hospital_name : item.use_hospital?.hos_name}</td>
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
                                                    <td colSpan={4} className='text-end fs-bold'>{t("Total Claim")}</td>
                                                    <td className='fs-bold text-end'>{numeral(total.total_medical_expenses).format('0,0') + ' ₭'}</td>
                                                    <td className='fs-bold text-end'>{numeral(total.total_money_exclude).format('0,0') + ' ₭'}</td>
                                                    <td className='fs-bold text-end'>{numeral(total.total_money_excess).format('0,0') + ' ₭'}</td>
                                                    <td className='fs-bold text-end'>{numeral(total.customtoPay).format('0,0') + ' ₭'}</td>
                                                    <td className='fs-bold text-end'>{numeral(total.total_expenses_payable).format('0,0') + ' ₭'}</td>
                                                    <td colSpan={3}></td>

                                                </tr>
                                            </tfoot>
                                        )}
                                    </table>
                                </div>
                                <NextPages dataTotal={totalItems} itemsPerPage={itemsPerPage} currentPage={currentPage} setCurrentPage={setCurrentPage} />
                            </Tabs.Tab>
                            <Tabs.Tab eventKey="2" title={t("Management list")}>
                                {data && <ManagementList data={dataList} />}
                            </Tabs.Tab>
                            <Tabs.Tab eventKey="3" title={t("Remaining management budget")}>
                                {data && <ItemUseInsurance data={dataList} />}
                            </Tabs.Tab>
                        </Tabs>

                    </div>
                </div>
            </>)}
            {open && <SearchContrack open={open} setOpen={() => setOpen(false)} reSponse={setData} />}


            <button className="btn-bottom rounded-pill bg-red" onClick={() => setOpen(true)} >
                <i className="fas fa-search  fs-4"></i>
            </button>
        </div>

    )
}

export default CheckUseTreatment