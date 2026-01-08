import { useState, useEffect } from "react";
import { CONFIG } from "./configApi";
// import moment from 'moment';
// import axios from "axios";
const api = CONFIG.URLAPI;

interface Province {
  porvince_id: number;
  porvince_name: string;
}

interface District {
  district_id: number;
  district_name: string;
}

export function useProvince() {
  const [itemProvince, setItemProvince] = useState<Province[]>([]);

  useEffect(() => {
    const showProvince = async () => {
      try {
        const response = await fetch(api + '/province');
        const jsonData = await response.json();
        setItemProvince(jsonData);
      } catch (error) {
        console.error('Error fetching province data:', error);
      }
    };
    showProvince();
  }, []);

  return itemProvince.map(item => ({ label: item.porvince_name, value: item.porvince_id }));
}

export function useDistrict(id: number | string | null) {
  const [itemDistrict, setItemDistrict] = useState<District[]>([]);

  useEffect(() => {
    const showDistrict = async () => {
      try {
        const response = await fetch(api + '/district/pv/' + id);
        const jsonData = await response.json();
        setItemDistrict(jsonData.rows);
      } catch (error) {
        console.error('Error fetching district data:', error);
      }
    };
    showDistrict();
  }, [id]);

  return itemDistrict.map(item => ({ label: item.district_name, value: item.district_id }));
}

export function useLavel(id: number | string | null) {
  const [itemLavel, setItemLavel] = useState<any[]>([]);
  useEffect(() => {
    const showLavel = async () => {
      try {
        const response = await fetch(api + '/lavel/cpn/' + id);
        const jsonData = await response.json();
        setItemLavel(jsonData);
      } catch (error) {
        console.error('Error fetching agent data:', error);
      }
    };
    showLavel();
  }, [id]);
  return itemLavel.map(item => ({ label: item.lavel_name, value: item.lavel_code }));
}


export function useCompanybuy(id: number | string | null) {
  const [itemCompany, setItemCompany] = useState<any[]>([]);
  useEffect(() => {
    const showCompany = async () => {
      try {
        const response = await fetch(api + '/companybuy/cpn/'+id);
        const jsonData = await response.json();
        setItemCompany(jsonData);
      } catch (error) {
        console.error('Error fetching agent data:', error);
      }
    };
    showCompany();
  }, [id]);
  return itemCompany.map(item => ({ label: item.in_com_name, value: item.in_com_code}));
}


// =========== useCompanyIn ===========
export function useCompanyIn(id: number | string | null) {
  const [itemCompany, setItemCompany] = useState<any>('');
  useEffect(() => {
    const showCompany = async () => {
      try {
        const response = await fetch(api + '/companybuy/in/'+id);
        const jsonData = await response.json();
        setItemCompany(jsonData);
      } catch (error) {
        console.error('Error fetching agent data:', error);
      }
    };
    showCompany();
  }, [id]);
  return itemCompany;
}




export function useStatus() {
  const [itemStatus, setItemStatus] = useState<any[]>([]);
  useEffect(() => {
    const showDepart = async () => {
      try {
        const response = await fetch(api + '/status');
        const jsonData = await response.json();
        setItemStatus(jsonData);
      } catch (error) {
        console.error('Error fetching agent data:', error);
      }
    };
    showDepart();
  }, []);
return itemStatus.map(item => ({ label: item.status_name, value: item.status_insurance_id}));
}




export function useTypeIpd() {
  const [itemTypeIpd, setItemTypeIpd] = useState<any[]>([]);
  useEffect(() => {
    const showTypeIpd = async () => {
      try {
        const response = await fetch(api + '/typeipd');
        const jsonData = await response.json();
        setItemTypeIpd(jsonData);
      } catch (error) {
        console.error('Error fetching agent data:', error);
      }
    };
    showTypeIpd();
  }, []);
  return itemTypeIpd.map(item => ({ label: item.type_ipd_name, value: item.type_ipd_code }));
}

export function useHospitalCpn(id: number | string | null) {
  const [itemHospital, setItemHospital] = useState<any[]>([]);
  useEffect(() => {
    const showHospital = async () => {
      try {
        const response = await fetch(api + '/hospital/cpn/'+id);
        const jsonData = await response.json();
        setItemHospital(jsonData);
      } catch (error) {
        console.error('Error fetching agent data:', error);
      }
    };
    showHospital();
  }, [id]);
  return itemHospital.map(item => ({ label: item?.hospital?.hos_name, value: item?.hospital_fk }));
}

export function useHospitalAll() {
  const [itemHospital, setItemHospital] = useState<any[]>([]);
  useEffect(() => {
    const showHospital = async () => {
      try {
        const response = await fetch(api + '/hospital/');
        const jsonData = await response.json();
        setItemHospital(jsonData);
      } catch (error) {
        console.error('Error fetching agent data:', error);
      }
    };
    showHospital();
  }, []);
  return itemHospital.map(item => ({ label: item.hos_name, value: item.hos_code }));
}

  

export function usePage(allItemValue: number) {
  return [
    { label: '100', value: 100 },
    { label: '250', value: 250 },
    { label: '500', value: 500 },
    { label: '1000', value: 1000 },
    { label: '1500', value: 1500 },
    { label: '--All--', value: allItemValue },
  ];
}
