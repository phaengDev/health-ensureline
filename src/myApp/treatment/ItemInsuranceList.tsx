import React, { useState, useEffect } from 'react';
import { Button, Modal, Loader, Placeholder } from 'rsuite';
import { CONFIG } from '../../config/configApi';
import numeral from 'numeral';
import axios from 'axios';
import { useTranslation } from "react-i18next";
import '../../i18n/i18n';
interface Props {
    open: boolean;
    onClose: () => void
    data: any;
    resPonse: (data: any[]) => void,
    datause: any[]
}
const ItemInsuranceList: React.FC<Props> = ({ open, onClose, data, resPonse, datause }) => {
    const api = CONFIG.URLAPI;
    const { t } = useTranslation();
    const [isLoading, setIsLoading] = useState(true);
    const [dataList, setDataList] = useState<any[]>([]);
    const fetchData = async () => {
        setIsLoading(true);
        try {
            const response = await axios.post(`${api}/price/item/ipd`, data);
            const jsonData = await response.data;
            console.log('Management Data:', jsonData);
            setDataList(jsonData);
            setIsLoading(false);
        } catch (error) {
            console.error('Error fetching management data:', error);
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (data) {
            fetchData();
        }
    }, [data]);


    const [checkedItems, setCheckedItems] = useState<{ [key: string]: boolean }>({});
    const handleCheckboxChange = (item: any) => {
        setCheckedItems((prev) => ({
            ...prev,
            [item.price_code]: !prev[item.price_code],
        }));
    };


    const handleSelectAll = () => {
        const allChecked = Object.keys(checkedItems).length === dataList.length;
        const newChecked: { [key: string]: boolean } = {};
        if (!allChecked) {
            dataList.forEach((item) => {
                newChecked[item.price_code] = true;
            });
        }
        setCheckedItems(newChecked);
    };

useEffect(() => {
  const initialChecked: { [key: string]: boolean } = {};
  datause.forEach((d: any) => {
    initialChecked[d.price_code_fk] = true;
  });
  setCheckedItems(initialChecked);
}, [dataList, datause]);

const handleSave = () => {
    const selectedItems = dataList.filter((item: any) => checkedItems[item.price_code]);

    // filter out items already in datause
    const newItems = selectedItems.filter(
        (item: any) => !datause.some((used) => used.price_code_fk === item.price_code)
    );

    // map only the new (non-duplicate) items
    const mappedItems = newItems.map((item: any) => ({
        insurance_list_fk: item.itemList.list_insurance_code,
        list_insurance_name: item.itemList.list_insurance_name,
        status_check_qty: item.qty.status_check_qty,
        price_insurance: item.price_insurance,
        type_ipd_qty_fk: item.ipd_qty_code_fk,
        type_ipd_opd_fk: item.type_ipd_code_fk,
        price_code_fk: item.price_code,
        treatment_costs: 0,
        treatment_qty: 1,
        exclude_money: 0,
        treatment_use: 0,
        treatment_excess: 0,
    }));

    resPonse(mappedItems);
    onClose();
};


    return (
        <Modal open={open} onClose={onClose} size={'lg'}>
            <Modal.Header>
                <Modal.Title className='py-1'>{t("Management list")}</Modal.Title>
            </Modal.Header>
            <Modal.Body className='p-0'>
                <div className="table-responsive">
                    <table className="table table-sm table-striped table-bordered table-hover text-nowrap">
                        <thead>
                            <tr>
                                <th className='text-center w-1'>{t("No")}</th>
                                <th className='text-center w-1'>
                                    <input className="form-check-input" checked={Object.keys(checkedItems).length === dataList.length}
                                        onChange={handleSelectAll} type="checkbox" />
                                </th>
                                <th>{t("Management list")}</th>
                                <th className='text-end w-10'>{t("Priece")}</th>
                                <th className='text-center w-5'>{t("Quantity")}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {isLoading ? (
                                <tr>
                                    <td colSpan={5} className="text-center">
                                        <div className="d-flex justify-content-center">
                                            <Placeholder.Grid rows={5} columns={6} active />
                                            <Loader backdrop content={t("Loading")} size="lg" vertical />
                                        </div>
                                    </td>
                                </tr>
                            ) :
                                dataList.map((item: any, index: number) => {
                                    // const data = datause.find((d: any) => d.price_code_fk === item.price_code);
                                    // const checked = data ? true : false;
                                    return (
                                        <tr key={index}>
                                            <td className="text-center">{index + 1}</td>
                                            <td className="text-center">
                                                <input
                                                    className="form-check-input"
                                                    type="checkbox"
                                                    checked={!!checkedItems[item.price_code]}
                                                    onChange={() => handleCheckboxChange(item)}
                                                />
                                            </td>
                                            <td >{item.itemList.list_insurance_name}</td>
                                            <td className="text-end">{numeral(item.price_insurance).format('0,0')}</td>
                                            <td className="text-center">{item.qty.status_check_qty === 2 ? `
                                        ${item.qty.type_ipd_qty} /ຄັ້ງ` : item.qty.status_check_qty === 3 ? `${numeral(item.price_insurance).format('0,0')}` : 'ບໍ່ຈຳກັດ'}</td>
                                        </tr>
                                    )
                                })}
                        </tbody>
                    </table>
                </div>
            </Modal.Body>
            <Modal.Footer>
                <Button appearance="primary" onClick={handleSave} ><i className="fas fa-check me-1"></i> {t("Add")}</Button>
                <Button onClick={onClose} appearance="primary" color='red'>{t("Close")}</Button>
            </Modal.Footer>
        </Modal>
    )
}

export default ItemInsuranceList