import React, { useState, useEffect } from 'react';
import Modal from 'react-bootstrap/Modal';
import { CONFIG,IMAGE } from '../../config/configApi';
import axios from 'axios';
import moment from 'moment';
import numeral from 'numeral';
import ModalBody from 'react-bootstrap/esm/ModalBody';
import { useTranslation } from "react-i18next";
import '../../i18n/i18n';
interface Props {
    open: boolean;
    onClose: () => void;
    id: string;
}
const ViewUseTreatment: React.FC<Props> = ({ open, onClose, id }) => {
    const api = CONFIG.URLAPI;
    const url = IMAGE.URL;
    const {t} = useTranslation();
    // const location = useLocation();
    //   const queryString = location.search;
    //   const encodedId = queryString.startsWith('?') ? queryString.slice(1) : queryString;

    const [data, setData] = useState<any>({});
    const [detail, setDetail] = useState<any[]>([]);
    const fetchData = async () => {
        try {
            const response = await axios.get(`${api}/treatment/${atob(id)}`);
            const jsonData = await response.data;
            setData(jsonData);
            setDetail(jsonData.detail);
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };
    useEffect(() => {
        fetchData();
    }, []);

    const total = detail?.reduce(
        (acc, item) => {
            acc.treatment_costs += parseFloat(item.treatment_costs) || 0;
            acc.exclude_money += parseFloat(item.exclude_money) || 0;
            acc.treatment_excess += parseFloat(item.treatment_excess) || 0;
            acc.treatment_use += parseFloat(item.treatment_use) || 0;
            return acc;
        },
        { treatment_costs: 0, exclude_money: 0, treatment_excess: 0, treatment_use: 0, }
    );


    const downloadFile = (fileName: string) => {
  const fileUrl = `${url}/../hospital/${fileName}`; 
  const link = document.createElement('a');
  link.href = fileUrl;
  link.setAttribute('download', fileName);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
    return (
       
        <Modal show={open} onHide={onClose} size='xl'>
            <ModalBody>
                <span role='button' onClick={onClose} className="d-flex justify-content-end mt-n4 me-n4"><i className="fa-solid fa-circle-xmark fs-1 text-red"></i></span>
                <div className="widget-chat">
                        <div className="widget-chat-header">
                            <div className="d-block d-lg-none">
                                <button type="button" className="btn border-0 shadow-none" data-toggle-className="messenger-chat-content-mobile-toggled" data-target="#messenger">
                                    <i className="fa fa-chevron-left fa-lg"></i>
                                </button>
                            </div>
                            <div className="widget-chat-header-content">
                                <div className="fs-5 fw-bold">{t("Get insurance by")} : {data?.contract?.company?.com_name}</div>
                                <div className="fs-5 fw-bold">{t("f&L")} : {data?.contract?.employ?.first_name} {data?.contract?.employ?.last_name}</div>
                                <div className="fs-5 fw-bold">{t("Buyer type")} : {data?.contract?.status?.status_name} (ID: {data?.contract?.id_contract})</div>
                                <div className="fs-5 fw-bold">{t("Clients name")} : {data?.use_company?.in_com_name}</div>
                                <div className="fs-5 fw-bold">{t("Hospital type")}: {data?.status_hospital===2 ? 'ໂຮງໝໍນອກເຄືອຂ່າຍ':'ໂຮງໝໍໃນເຄືອຂ່າຍ'}</div>
                            </div>
                            <div className="">
                                <div className='fs-5 fw-bold'><span className='fs-bold'>{t("Policy No")}</span> : {data?.contract?.contract_number}</div>
                                <div className='fs-5 fw-bold'><span className='fs-bold'>{t("Start date")} : </span>{moment(data?.contract?.contract_satart_date).format('DD/ MM/ YYYY')}</div>
                                <div className='fs-5 fw-bold'><span className='fs-bold'>{t("End date")} : </span> {moment(data?.contract?.contract_end_date).format('DD/ MM/ YYYY')}</div>
                                <div className='fs-5 fw-bold'><span className='fs-bold'>{t("Hospital Name")}:</span> {data?.status_hospital===2 ? data?.hospital_name : data?.use_hospital?.hos_name}</div>
                                <div className='fs-5 fw-bold'><span className='fs-bold'>{t("Details")}:</span> {data?.disease_name}</div>
                            </div>
                        </div>
                        <div className="widget-chat-body bg-white p-0" data-scrollbar="true" data-width="100%" data-height="100%">
                            <div className="table-responsive me-1">
                                <table className="table table-striped table-bordered table-hover text-nowrap">
                                    <thead>
                                        <tr>
                                            <th className='text-center'>{t("No")}</th>
                                            <th>{t("Management list")}</th>
                                            <th className='text-end'>{t("The money management circle")}</th>
                                            <th className='text-end'>{t("Cost of treatment")}</th>
                                            <th className='text-center'>{t("Quantity")}</th>
                                            <th className='text-end'>{t("Exception")}</th>
                                            <th className='text-end'>{t("Exceed")}</th>
                                            <th className='text-end'>{t("Insurance cover")}</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {detail?.map((item: any, index: number) => (
                                            
                                    <tr>
                                        <td className='text-center'>{index + 1}</td>
                                        <td>{item?.usePrice?.itemList.list_insurance_name}</td>
                                        <td className='text-end'>{numeral(item?.usePrice?.price_insurance).format('0,0')}</td>
                                        <td className='text-end'>{numeral(item?.treatment_costs).format('0,0')}</td>
                                        <td className='text-center'>{item.treatment_qty}</td>
                                        <td className='text-end'>{numeral(item?.exclude_money).format('0,0')}</td>
                                        <td className='text-end'>{numeral(item?.treatment_excess).format('0,0')}</td> 
                                        <td className='text-end'>{numeral(item?.treatment_use).format('0,0')}</td> 
                                    </tr>
                                     ))}
                                    </tbody>
                                    <tfoot className='border-none'>
                                        <tr className=''>
                                            <td colSpan={3} className='text-end fw-bold bg-dark text-white fs-bold'> {t("Total Claim")}</td>
                                            <th className='text-end fs-bold'>{numeral(total.treatment_costs).format('0,0')}</th>
                                            <th className='text-center fs-bold'></th>
                                            <th className='text-end fs-bold bg-orange text-white'>{numeral(total.exclude_money).format('0,0')}</th>
                                            <th className='text-end fs-bold bg-red text-white'>{numeral(total.treatment_excess).format('0,0')}</th>
                                            <th className='text-end fs-bold bg-green text-white'>{numeral(total.treatment_use).format('0,0')}</th>
                                        </tr>
                                        <tr className='border-bottom-0'>
                                            <td colSpan={2} rowSpan={2} className='border-none '></td>
                                            <td colSpan={5} className='text-end fs-bold border-start-0'>{t("Total Claim")}</td>
                                            <td className='text-end fs-bold'>{numeral(parseFloat(data.total_money_exclude) + parseFloat(data.total_money_excess)).format('0,0') + ' ₭'}</td>
                                        </tr>
                                        <tr>    
                                            <td colSpan={5} className='text-end fs-bold  border-start-0'>{t("Insurance cover")}	</td>
                                            <td className='text-end fs-bold'>{numeral(data.total_expenses_payable).format('0,0') + ' ₭'}</td>
                                        </tr>
                                    </tfoot>
                                </table>
                            </div>
                            <div className='d-flex mb-2'>
                                <h5><u> {t("Details")}:</u> <small className='text-dark fs-14px'>{data.treatment_remark}</small></h5>
                            </div>
                        </div>
                        <div>
                            {data.file_document && 
                            <div className='d-flex'>
                                <a href='#' onClick={(e) => {
                                    e.preventDefault(); // prevent default anchor behavior
                                    downloadFile(data.file_document);
                                    }}>
                                    <i className="fa-solid fa-download me-1"></i> {data.file_document}
                                    </a>
                                </div>
                                }
                        </div>
                    </div>
            </ModalBody>
        </Modal>

    )
}

export default ViewUseTreatment