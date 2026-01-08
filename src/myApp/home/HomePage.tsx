import React, { useEffect, useState } from 'react'
import { Col, Grid, Row, Stat, HStack, VStack, Progress, Card, } from 'rsuite';
import PieChartIcon from '@rsuite/icons/PieChart';
import ChartSumYear from './ChartSumYear';
import ChartSumMonth from './ChartSumMonth';
// import moment from 'moment';
import { CONFIG } from '../../config/configApi';
import axios from 'axios';
import numeral from 'numeral';
import { useTranslation } from "react-i18next";
import '../../i18n/i18n';
interface ChartIconProps {
  size: number | string;
}
const HomePage: React.FC = () => {
  const api = CONFIG.URLAPI;
  const { t } = useTranslation();
  const companyId = localStorage.getItem('companyId');
  const ChartIcon: React.FC<ChartIconProps> = ({ size }) => (
    <PieChartIcon style={{ fontSize: size, marginRight: 10 }} />
  );
  const [search, setSearch] = useState<any>({
    companyBuyId: null,
    companyId: companyId,
  });
  const [data, setData] = useState<any>({});
  const [status, setStatus] = useState<any[]>([]);
  const fetchData = async () => {
    try {
      const response = await axios.post(`${api}/insurance/count`, search);
      const jsonData = await response.data;
      setData(jsonData);
      setStatus(jsonData.status);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const [sumUse, setSumUse] = useState<any[]>([]);
  const fetchUseItem = async () => {
    try {
      const response = await axios.post(`${api}/price/ipd`, { companyId });
      const jsonData = await response.data;
      setSumUse(jsonData);
    } catch (error) {
      console.error('Error fetching sum use data:', error);
    }
  };


  const [sumYear, setSumYear] = useState<any[]>([]);
  const fetchSumYear = async () => {
    try {
      const response = await axios.post(`${api}/treatment/sum`, search);
      const jsonData = await response.data;
      setSumYear(jsonData);
    } catch (error) {
      console.error('Error fetching sum year data:', error);
    }
  }

  useEffect(() => {
    fetchData();
    fetchUseItem();
    fetchSumYear();
    setSearch({ ...search, companyBuyId: null });
  }, []);

  const total = sumUse.reduce((acc: number, item: any) => acc + Number(item.total_expenses || 0), 0);
  return (
    <div id="content" className="app-content">

      <Grid fluid>
        <Row className='mb-2'>
          <Col xs={12} md={6}>
            <Stat bordered icon={<i className="fa-solid fa-users-viewfinder fs-30px"></i>} >
              <Stat.Value>{data.itemAll}</Stat.Value>
              <Stat.Label>{t('Total Insured Person')}</Stat.Label>
            </Stat>
          </Col>
          <Col xs={12} md={6}>
            <Stat bordered >
              <HStack spacing={Math.trunc((data.itemNew / data.itemAll) * 100)}>
                <Progress.Circle
                  percent={10}
                  style={{ width: 50 }}
                  strokeColor="#87d068"
                  strokeWidth={10}
                  trailWidth={10}
                />
                <VStack>
                  <Stat.Label>{t('newcomers')}</Stat.Label>
                  <Stat.Value>{data.itemNew}</Stat.Value>
                </VStack>
              </HStack>
            </Stat>
          </Col>
          <Col xs={12} md={6}>
            <Stat bordered >
              <HStack spacing={16}>
                <Progress.Circle
                  percent={Math.trunc((data.endItem / data.itemAll) * 100)}
                  style={{ width: 50 }}
                  strokeColor="orange"
                  strokeWidth={10}
                  trailWidth={10}
                />
                <VStack>
                  <Stat.Label>{t('ends the coverage')}</Stat.Label>
                  <Stat.Value>{data.endItem}</Stat.Value>
                </VStack>
              </HStack>
            </Stat>
          </Col>
          <Col xs={12} md={6}>
            <Stat bordered >
              <HStack spacing={16}>
                <Progress.Circle
                  percent={Math.trunc((data.outItem / data.itemAll) * 100)}
                  style={{ width: 50 }}
                  strokeColor="red"
                  strokeWidth={10}
                  trailWidth={10}
                />
                <VStack>
                  <Stat.Label>{t('Resigned Insured Person')}</Stat.Label>
                  <Stat.Value>{data.outItem}</Stat.Value>
                </VStack>
              </HStack>
            </Stat>
          </Col>
        </Row>

        <Row className='mb-2'>
          {status.map((item: any, index: number) => (
            <Col xs={12} md={6} key={index} className='mb-2'>
              <Stat bordered className='bg-orange-400 '>
                <HStack spacing={16}>
                  <Progress.Circle
                    percent={Math.trunc((item.countItem / data.itemAll) * 100)}
                    style={{ width: 50 }}
                    strokeColor={item.color}
                    strokeWidth={10}
                    trailWidth={10}
                  />
                  <VStack>
                    <Stat.Label>{item.status_name}</Stat.Label>
                    <Stat.Value>{item.countItem} <span className='fs-16px'>{t('Insured Person')}</span></Stat.Value>
                  </VStack>
                </HStack>
              </Stat>
            </Col>
          ))}
        </Row>

        <Row className='mb-3'>
          {sumUse.map((item: any, index: number) => (
            <Col xs={12} md={6} key={index} className='mb-2'>
              <Stat bordered icon={<ChartIcon size="3em" />} className='bg-blue-400 '>
                <Stat.Value>{numeral(item.total_expenses).format('0,0')}</Stat.Value>
                <Stat.Label className='text-dark'>{item.type_ipd_name}</Stat.Label>
              </Stat>
            </Col>
          ))}
          <Col xs={12} md={6} className='mb-2'>
            <Stat bordered icon={<ChartIcon size="3em" />} className='bg-green '>
              <Stat.Value>{numeral(total).format('0,0')}</Stat.Value>
              <Stat.Label className='text-dark'>{t('All')}</Stat.Label>
            </Stat>
          </Col>
        </Row>

        <Row>
          <Col xs={24} md={16}>
            <Card>
              <ChartSumMonth data={sumYear} />
            </Card>
          </Col>
          <Col xs={24} md={8}>
            <Card>
              <ChartSumYear data={sumUse} />
            </Card>
          </Col>
        </Row>
      </Grid>


    </div>
  )
}
export default HomePage;
