import React, { useState, useEffect } from 'react';
import { CONFIG } from '../../config/configApi';
import axios from 'axios';
import numeral from 'numeral';
import {Loader, Placeholder } from 'rsuite';
import { useTranslation } from "react-i18next";
import '../../i18n/i18n';
interface Props {
    data: any
}
const ItemUseInsurance: React.FC<Props> = ({ data }) => {
    const api = CONFIG.URLAPI;
    const {t} = useTranslation();

    const [isLoading, setIsLoading] = useState(true);
    const [dataList, setDataList] = useState<any[]>([]);
    const fetchData = async () => {
        setIsLoading(true);
        try {
            const response = await axios.post(`${api}/price/use`, data);
            const jsonData = await response.data;
            console.log('Management Data:', jsonData);
            setDataList(jsonData);
        } catch (error) {
            console.error('Error fetching management data:', error);
            setIsLoading(false);
        } finally {
            setIsLoading(false);
        }
    };
    useEffect(() => {
        {
            data &&
            fetchData();
        }
    }, [data]);
    return (
    <>
            <div className="table-responsive">
                <table className="table table-striped table-bordered table-vcenter text-nowrap mb-0">
                    <thead>
                        <tr>
                            <th className="text-center">{t("No")}</th>
                            <th>{t("Management list")}</th>
                            <th>{t("Type of Coverage")}</th>
                            <th className="text-end">{t("Money circle")}</th>
                            <th className="text-center">{t("Status")}</th>
                            <th className="text-end">{t("Amount used")}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {isLoading ? (
                            <tr>
                                <td colSpan={6} className="text-center">
                                    <div className="d-flex justify-content-center">
                                        <Placeholder.Grid rows={5} columns={6} active />
                                        <Loader content={t("Loading")} size="lg" vertical />
                                    </div>
                                </td>
                            </tr>
                        ) : 
                            dataList.map((item: any, index: number) => (
                                <tr key={index}>
                                    <td className="text-center">{index + 1}</td>
                                    <td >{item.itemList.list_insurance_name}</td>
                                    <td >{item.types.type_ipd_name}</td>
                                    <td className="text-end">{numeral(item.price_insurance).format('0,0')}</td>
                                    <td className="text-center">{item.qty.status_check_qty === 2 ? `
                                     ${item.qty.type_ipd_qty} /ຄັ້ງ` : item.qty.status_check_qty === 3 ? `${numeral(item.price_insurance).format('0,0')}` : 'ບໍ່ຈຳກັດ'}</td>
                                    <td className="text-end">{numeral(item.total_use).format('0,0')}</td>
                                </tr>
                            ))
                            }
                    </tbody>
                </table>
            </div>
            </>
            )
}

            export default ItemUseInsurance