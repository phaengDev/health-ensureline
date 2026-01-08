import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom';
import moment from 'moment';
import { CONFIG, IMAGE } from '../../config/configApi';
import { DatePicker, Input, Button, SelectPicker, InputNumber, IconButton, InputPicker, Grid, Row, Col, Loader } from 'rsuite';
import AttachmentIcon from '@rsuite/icons/Attachment';
import TrashIcon from '@rsuite/icons/Trash';
import ItemInsuranceList from './ItemInsuranceList';
import axios from 'axios';
import numeral from 'numeral';
import { useHospitalCpn } from '../../config/SelectOption';
import { Notific } from '../../utils/Notification';
import { useTranslation } from "react-i18next";
import '../../i18n/i18n';
const FormEditTreatment: React.FC = () => {
    const location = useLocation();
    const data = location.state?.treatmentData;
  const { t } = useTranslation();

    const api = CONFIG.URLAPI;
    const url = IMAGE.URL
    const companyId = localStorage.getItem('companyId');

    const hospital = useHospitalCpn(companyId);

    const [values, setValues] = useState<any>({
        disease_name: data?.disease_name,
        create_date: new Date(data?.create_date),
        treatment_remark: data?.treatment_remark,
        hospital_code_fk: data?.hospital_code_fk,
        hospital_name: data?.hospital_name,
        status_hospital: data?.status_hospital,
        total_medical_expenses: data?.total_medical_expenses,
        total_money_excess: data?.total_money_excess,
        total_expenses_payable: data?.total_expenses_payable,
        total_money_exclude: data?.total_money_exclude,
        total_medical_expenses_use: data?.total_medical_expenses_use,
        dataList: []
    });

    const [fileList, setFileList] = useState<any[]>([]);
    const fetchItemUses = async () => {
        try {
            const response = await axios.get(`${api}/treatment/itemuse/${data?.treatment_tital_id}`);
            const dataJson = response.data;
            const mapped = dataJson.map((item: any) => ({
                insurance_list_fk: item.coverage?.list_insurance_code,
                list_insurance_name: item.coverage?.list_insurance_name,
                status_check_qty: item.usePrice.qty.status_check_qty,
                price_insurance: item.usePrice.price_insurance,
                type_ipd_qty_fk: item.type_ipd_qty_fk,
                type_ipd_opd_fk: item.type_ipd_opd_fk,
                price_code_fk: item.price_code_fk,
                treatment_costs: item.treatment_costs ?? 0,
                treatment_qty: item.treatment_qty ?? 0,
                exclude_money: item.exclude_money ?? 0,
                treatment_use: item.treatment_use ?? 0,
                treatment_excess: item.treatment_excess ?? 0
            }));
            // setFileList(mapped);
            setFileList([...mapped]);
        } catch (error) {
            console.error('Error fetching item uses:', error);
            return [];
        }
    }

    const [open, setOpen] = useState(false);
    const [dataItem, setDataItem] = useState<any>({
        typeIpdId: data?.type_ipd_opd_fk,
        lavelId: data?.contract.level_code_fk,
        companyId: data?.contract.companies_code_fk
    });
    const handleAddList = () => {
        setOpen(true);
    }


    useEffect(() => {
        setDataItem({
            typeIpdId: data?.type_ipd_opd_fk,
            lavelId: data?.contract.level_code_fk,
            companyId: data?.contract.companies_code_fk
        })
        fetchItemUses();
    }, [data]);


    const handleMoves = (index: number) => {
        setFileList((prev) => prev.filter((_, i) => i !== index));
    };

    const handleInputChange = (index: number, field: string, value: number | string | null) => {
        setFileList((prev) => {
            const updated = [...prev];
            const item = updated[index];
            const newValue = value ?? 0;
            item[field] = newValue;
            const cost = field === 'treatment_costs' ? newValue : item.treatment_costs ?? 0;
            const qty = field === 'treatment_qty' ? newValue : item.treatment_qty ?? 0;
            const exclude = field === 'exclude_money' ? newValue : item.exclude_money ?? 0;
            const priceMain = parseFloat(item.price_insurance ?? 0);

            // Make sure both values are numbers
            const costNum = parseFloat(cost) || 0;
            const qtyNum = parseFloat(qty) || 0;
            const treatment_use = (costNum * qtyNum) <= priceMain ? costNum * qtyNum : priceMain;
            if (field === 'treatment_costs' || field === 'treatment_qty') {
                item.treatment_use = treatment_use;
            }

            if (field === 'exclude_money') {
                item.treatment_use = treatment_use - exclude;
            }

            if (costNum * qtyNum >= priceMain) {
                item.treatment_excess = ((costNum * qtyNum) - priceMain);
            }
            updated[index] = { ...item };
            return updated;
        });
    };


    // const getTotal = (key: keyof typeof fileList[0]) => {
    //     return fileList.reduce((sum, item) => sum + parseFloat(item[key] || 0), 0);
    // };
    const getTotal = (key: keyof typeof fileList[0]) => {
        return fileList.reduce((sum, item) => {
            const value = parseFloat(item[key] as any) || 0;
            return sum + value;
        }, 0);
    };

    const [loading, setLoading] = useState(false);
    const handleEditTreatment = async () => {
        const updatedValues = {
            ...values,
            dataList: fileList
        };
        setValues(updatedValues);
        try {
            setLoading(true);
            const response = await axios.put(`${api}/treatment/${data?.treatment_tital_id}`, updatedValues, {
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            if (response.status === 200) {
                Notific.success(response.data.message);
                window.location.href = '/treat-new';
            }
        } catch (error) {
            console.error('Error updating treatment:', error);
            Notific.error('error')
        } finally {
            setLoading(false);
        }
    }

    const getTotalMedicalExpenses = () => {
        return fileList.reduce((sum, item) => {
            const cost = parseFloat(item.treatment_costs || 0);
            const qty = parseFloat(item.treatment_qty || 0);
            return sum + (cost * qty);
        }, 0);
    };

    // const updateTotals = () => {
    //     setValues({
    //         ...values,
    //         total_medical_expenses: getTotal('treatment_costs') * getTotal('treatment_qty'), //   ລວມເງິນການປິ່ນປົວທັງໝົດ
    //         total_money_excess: getTotal('treatment_excess'), //  ລວມວົງເງິນທີ່ເກີນຄວາມຄຸ້ມຄອງ
    //         total_expenses_payable: getTotal('treatment_use'), //  ລວມວົງເງິນທີຕ້ອງຈ່າຍ
    //         total_money_exclude: getTotal('exclude_money'), // ລວມເງິນຍົກເວັ້ນ
    //         total_medical_expenses_use: getTotal('treatment_use'), //  ລວມທີ່ຄຸ້ມຄອງໄດ້
    //     });
    // };

    const updateTotals = () => {
        setValues({
            ...values,
            total_medical_expenses: getTotalMedicalExpenses(), // ✅ correct per-row calculation
            total_money_excess: getTotal('treatment_excess'),
            total_expenses_payable: getTotal('treatment_use'),
            total_money_exclude: getTotal('exclude_money'),
            total_medical_expenses_use: getTotal('treatment_use'),
        });
    };

    useEffect(() => {
        updateTotals();
    }, [fileList]);

    function toThousands(value: number | string | null | undefined): string {
        if (value === null || value === undefined || value === '') return '';
        const strValue = typeof value === 'number' ? value.toString() : value;
        return strValue.replace(/\d{1,3}(?=(\d{3})+(\.\d*)?$)/g, '$&,') + ' ₭';
    }
    return (
        <div id="content" className="app-content p-0 bg-component h-100">
            <div className="profile text-start">
                <div className="profile-header  bg-dark row">
                    <div className="profile-header-cover "></div>
                    <div className="profile-header-content col-md-5">
                        <div className="profile-header-img">
                            <img src={`${url}/company/${data?.contract.company.com_logo}`} alt="" />
                        </div>
                        <div className="profile-header-info">
                            <h6 className="mb-2">{t("Insured Persons Name")}: {data?.contract.employ.first_name + ' ' + data?.contract.employ.last_name}</h6>
                            <h5 className="mb-2">{t("Phonee")}: {data?.contract.employ.mobile_tel}</h5>
                            <h5 className="mb-2">ID: {data?.contract.id_contract}</h5>
                        </div>
                    </div>
                    <div className="profile-header-content col-md-4">
                        <div className="profile-header-info">
                            <h4 className="mt-0 mb-1">{t("Policy No")}: {data?.contract.contract_number}</h4>
                            <h5 className="mb-2">{t("Start date")}: {moment(data.contract.contract_satart_date).format('DD/MM/YYYY')}</h5>
                            <h5 className="mb-2">{t("End date")}: {moment(data.contract.contract_end_date).format('DD/MM/YYYY')}</h5>
                        </div>
                    </div>
                    <div className="profile-header-content col-md-3">
                        <div className="profile-header-info">
                            <h5 className="mt-0 mb-1">{t("Clients name")}: {data?.contract.customer.in_com_name}</h5>
                            <h5 className="mb-2">{t("optionName")}: {data?.contract.in_lavel.lavel_name}</h5>
                            <h5 className="mb-2">{t("Type of Coverage")}: {data?.use_ipd.type_ipd_name}</h5>
                        </div>
                    </div>
                </div>
            </div>
            <div className="profile-content">
                <div className="row">
                    <div className="col-md-3 col-6">
                        <label htmlFor="" className='form-label'>{t("Date of Treatment")} </label>
                        <DatePicker oneTap value={values.create_date} onChange={(value) => { setValues({ ...values, create_date: value }) }} placeholder="ວັນທີປົ່ນປົວ" block />
                    </div>
                    <div className="col-md-4 col-6">
                        <label htmlFor="" className='form-label'>{t("Disease")}</label>
                        <Input placeholder={t("Disease")} value={values.disease_name} onChange={(value) => { setValues({ ...values, disease_name: value }) }} />
                    </div>
                    <div className="col-sm-3 mt-4">
                        <label className='btn btn-primary fs-14px'><i className="fa-solid fa-cloud-arrow-up me-1"></i> {t("Select attachment")}
                            <input type="file" className="d-none" disabled onChange={(e) => { setValues({ ...values, file_document: e.target.files![0] }) }} />
                        </label>
                        {values.file_document && (
                            <div className="mt-2">
                                <AttachmentIcon /> {values.file_document.name} <span className='float-end' role='button' onClick={() => { setValues({ ...values, file_document: null }) }}><i className="fa-solid fa-xmark text-red fs-2"></i></span>
                            </div>
                        )}
                    </div>
                    <div className="col-sm-2 mt-4 mb-3 text-end">
                        <Button appearance='primary' onClick={handleAddList} color='green' ><i className="fa-solid fa-list me-2"></i> {t("Select a management item")}</Button>
                    </div>
                </div>
                <div className="row">
                    <div className="col-md-4 col-5 mt-3">
                        <label htmlFor="" className='form-label'>{t("Type of hospital")}</label>
                        <InputPicker data={[{
                            label: t("Hospital in network"),
                            value: 1,
                        }, {
                            label: t("Out network hospitals"),
                            value: 2,
                        }]} value={values.status_hospital} onChange={(value) => { setValues({ ...values, status_hospital: value }) }} block readOnly />
                    </div>

                    <div className="col-md-8 col-7 mt-3">
                        <label htmlFor="" className='form-label'>{t("Hospital Name")} </label>
                        {values.status_hospital === 1 ? (
                            <SelectPicker data={hospital} value={values.hospital_code_fk} onChange={(value) => { setValues({ ...values, hospital_code_fk: value }) }} placeholder={t("Hospital Name")} block />
                        ) : (
                            <Input placeholder={t("Hospital Name")} value={values.hospital_name} onChange={(value) => { setValues({ ...values, hospital_name: value }) }} />
                        )}
                    </div>
                </div>

                <div className="table-responsive mt-2">
                    <table className="table table-sm table-striped table-bordered table-hover text-nowrap">
                        <thead>
                            <tr>
                                <th className='text-center w-1'>{t("No")}</th>
                                <th>{t("Management")}</th>
                                <th className='w-10 text-end'>{t("Money circle")}</th>
                                <th className='w-15'>{t("Medical Expense")}</th>
                                <th className='w-10'>{t("Quantity")}</th>
                                <th className='w-10'>{t("Exception")}</th>
                                <th className='w-10 text-end'>{t("Total expense")}</th>
                                <th className='w-10 text-end'>{t("Exceed")}</th>
                                <th className='text-center w-1'>{t("Delete")}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {fileList.map((item, index) => {
                                return (
                                    <tr key={index}>
                                        <td className='text-center'>{index + 1}</td>
                                        <td>{item.list_insurance_name}</td>
                                        <td className='text-end fs-bold'>{numeral(item.price_insurance).format('0,0')}</td>
                                        <td><InputNumber size={'sm'} value={item.treatment_costs} onChange={(value) => handleInputChange(index, 'treatment_costs', value)} formatter={toThousands} /></td>
                                        <td><InputNumber size={'sm'} value={item.treatment_qty} onChange={(value) => handleInputChange(index, 'treatment_qty', value)} /></td>
                                        <td><InputNumber size={'sm'} value={item.exclude_money} onChange={(value) => handleInputChange(index, 'exclude_money', value)} formatter={toThousands} /></td>
                                        <td className='text-end fs-bold'>{numeral(item.treatment_use).format('0,0')}</td>
                                        <td className='text-end fs-bold'>{numeral(item.treatment_excess).format('0,0')}</td>
                                        <td className='text-center'> <IconButton icon={<TrashIcon />} onClick={() => handleMoves(index)} color="red" appearance="primary" size="xs" /></td>
                                    </tr>
                                )
                            })}
                        </tbody>
                        <tfoot>
                            <tr>
                                <td colSpan={4} className='border-0'></td>
                                <td colSpan={6} className='text-end'>
                                    <Input as={'textarea'} rows={1} value={values.treatment_remark} onChange={(value) => {
                                        setValues({ ...values, treatment_remark: value })
                                    }} placeholder={t("Details")} />
                                </td>
                            </tr>
                            <tr>
                                <td colSpan={4} className='text-end fs-bold border-0'>{t("Total Claim")}</td>
                                <td colSpan={2} className='text-end bg-dark text-white fs-bold'>
                                    {numeral(getTotalMedicalExpenses()).format('0,0')} ₭
                                </td>
                                <td colSpan={3} className='text-end bg-green text-white fs-bold'>
                                    {numeral(getTotal('exclude_money')).format('0,0')} ₭
                                </td>
                            </tr>
                            <tr>
                                <td colSpan={4} className='text-end border-0 fs-bold'>{t("Total money that can be managed")}</td>
                                <td colSpan={2} className='text-end fs-bold'>
                                    {numeral(getTotal('treatment_use')).format('0,0')} ₭
                                </td>
                                <td colSpan={3} className='text-end bg-red text-white fs-bold'>
                                    {numeral(getTotal('treatment_excess')).format('0,0')} ₭
                                </td>
                            </tr>
                            <tr>
                                <td colSpan={4} className='text-end border-0 fs-bold'>{t("Total expense")}</td>
                                <td colSpan={5} className='text-end fs-bold'>
                                    {numeral(getTotal('treatment_excess') + getTotal('exclude_money')).format('0,0')} ₭
                                </td>
                            </tr>
                            <tr>
                                <td colSpan={4} className='text-end border-0 fs-bold'>{t("Insurance cover")}</td>
                                <td colSpan={5} className='text-end fs-bold'>
                                    {numeral(getTotal('treatment_use')).format('0,0')} ₭
                                </td>
                            </tr>
                        </tfoot>

                    </table>
                </div>
            </div>

            <div className='button-bottom'>
                <Grid fluid>
                    <Row>
                        <Col xs={12} md={12}>
                            <Button color='green' onClick={handleEditTreatment} appearance="primary" disabled={loading} block> {loading ? (<Loader content={t("Recording")} />) : (t("Save"))} </Button>
                        </Col>
                        <Col xs={12} md={12}>
                            <Button appearance="primary" color='red' block>{t("Start over")}</Button>
                        </Col>
                    </Row>
                </Grid>
            </div>
            {open && <ItemInsuranceList open={open} onClose={() => setOpen(false)} data={dataItem} resPonse={(newItems) => {
                setFileList((prev) => [...prev, ...newItems]);
            }}
             datause={fileList} />}
        </div>


    )
}

export default FormEditTreatment