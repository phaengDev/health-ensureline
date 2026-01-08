import React, { useState } from 'react';
import { Modal, Input, InputGroup,Loader } from 'rsuite';
import { CONFIG } from '../../config/configApi';
import axios from 'axios';
import { useTranslation } from "react-i18next";
import '../../i18n/i18n';
interface Props {
    open: boolean;
    setOpen: (open: boolean) => void;
    reSponse: (data: any) => void;
}
const SearchContrack: React.FC<Props> = ({ open, setOpen, reSponse }) => {
    const api = CONFIG.URLAPI;
    const { t } = useTranslation();
    const companyId = localStorage.getItem('companyId');
    const [searchTerm, setSearchTerm] = useState({
        companyId: companyId,
        contract_number: ''
    });
    const [isLoading, setIsLoading] = useState(false);
    const [textError, setTextError] = useState('');
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        try {
            setIsLoading(true);
            const response = await axios.post(`${api}/insurance/search`, searchTerm);
            if (response.status === 200) {
              setOpen(true);
                reSponse(response.data);
                 setTextError('');
            }{
                setTextError('========= ບໍ່ພົບຂໍ້ມູນທີ່ຄົ້ນຫາ =========');
                  setOpen(false);
            }
        }
        catch (error) {
            console.error('Error searching contract:', error);
            reSponse(null);
              setTextError('========= ບໍ່ພົບຂໍ້ມູນທີ່ຄົ້ນຫາ =========');
        }
        finally {
            setIsLoading(false);
        }
    };
    return (
        <Modal open={open} onClose={() => setOpen(false)} backdrop="static" keyboard={true} className='rounded-4'>
            <div className='mt-n3 float-end me-n3' role='button' onClick={() => setOpen(false)}><i className="fa-regular fa-circle-xmark text-red fs-1"></i></div>
            <Modal.Body>
                <div className='d-flex flex-column align-items-center mb-2'>
                    <img src="../assets/img/icon/searching.png" className='w-25 mb-3' alt="" />
                    <h5 className='text-center'>{t("Search contract number")}</h5>
                </div>
                <form onSubmit={handleSubmit}>
                    <InputGroup inside className='rounded-pill p-0-5' size='lg'>
                        <Input size='lg' placeholder={t("Enter the contract number")}onChange={(value) => setSearchTerm({ ...searchTerm, contract_number: value })} className='rounded-pill  px-3 text-center' autoFocus  autoComplete='off' required />
                        <InputGroup.Button appearance='primary' type='submit' color='red' className='rounded-pill'>
                            <i className="fa fa-search me-1"></i> {t("Search")}
                        </InputGroup.Button>
                    </InputGroup>
                </form>
                {textError && (
                    <div className='text-center mt-3 fs-2 text-red'>
                         {textError}
                    </div>
                )}
                {isLoading && (
                    <div className='d-flex justify-content-center mt-3'>
                         <Loader backdrop content={t("Loading")} size="lg" vertical />
                    </div>
                )}
            </Modal.Body>
        </Modal>
    )
}

export default SearchContrack