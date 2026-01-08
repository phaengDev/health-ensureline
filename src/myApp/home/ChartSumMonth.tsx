import React from 'react';
import ReactApexChart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';
import numeral from 'numeral';

interface MonthlyData {
  month: string;
  totalSum: number;
  getCashSum?: number;
  getTransferSum?: number;
  refundSum?: number;
}

interface Props {
  data: MonthlyData[];
}

const ChartSumMonth: React.FC<Props> = ({ data }) => {
  const months = data.map(item => item.month);
  const totalSums = data.map(item => item.totalSum ?? 0);
  const series = [
    {
      name: 'ລວມຍອດຂາຍ',
      type: 'column',
      data: totalSums,
    },
  ];
  const options: ApexOptions = {
    chart: {
      height: 350,
      type: 'line',
    },
    stroke: {
      width: [0, 4],
    },
    title: {
      text: 'ລາຍງານຍອດຂາຍລາຍເດືອນ',
      align: 'center',
      style: {
        fontFamily: 'Phetsarath OT',
        fontSize: '16px',
        fontWeight: 'bold',
      },
    },
    yaxis: [
      {
        title: {
          text: 'ລວມຍອດຂາຍ',
          style: {
            fontFamily: 'Phetsarath OT',
          }
        },
        labels: {
      formatter: val => numeral(val).format('0,0'),
    },
      },
    ],
    tooltip: {
      y: {
        formatter: (val: number) => numeral(val).format('0,0'),
      },
    },
    labels: months,
  };

  return (
    <div>
      <div id="chart">
        <ReactApexChart
          options={options}
          series={series}
          type="line"
          height={350}
        />
      </div>
    </div>
  );
};

export default ChartSumMonth;
