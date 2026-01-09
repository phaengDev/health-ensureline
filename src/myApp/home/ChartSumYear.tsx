import React, { useMemo } from 'react';
import ReactApexChart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';
import numeral from 'numeral';

interface Props {
  data: Array<{
    total_expenses: string;
    type_ipd_name: string;
  }>;
}

const ChartSumYear: React.FC<Props> = ({ data }) => {
  if (!data?.length) {
    return <div className="text-center d-flex justify-content-center align-items-center h-100 mt-5 fs-3 b-5 text-red">ບໍ່ມີຍອດຂາຍປະຈຳປີນີ້</div>;
  }
  // Prepare series and labels whenever `data` changes
  const series = useMemo(
    () => data.map((item) => parseFloat(item.total_expenses)),
    [data]
  );
  const labels = useMemo(
    () => data.map((item) => item.type_ipd_name),
    [data]
  );
  const options = useMemo<ApexOptions>(
  () => ({
    chart: { type: 'donut', fontFamily: 'Phetsarath OT' },
    labels,
    legend: { position: 'bottom', fontFamily: 'Phetsarath OT' },
    tooltip: {
      y: {
        formatter: (val: number) => numeral(val).format('0,0') + ' ₭',
      },
    },
    plotOptions: {
      pie: {
        donut: {
          labels: {
            show: true,
            name: {
              show: true,
              fontFamily: 'Phetsarath OT',
            },
            value: {
              show: true,
              fontFamily: 'Phetsarath OT',
              formatter: (val: string) => numeral(val).format('0,0') + ' ₭',
            },
            total: {
              show: true,
              label: 'ລວມທັງໝົດ',
              fontFamily: 'Phetsarath OT',
              fontSize: '16px',
              formatter: () =>
                numeral(
                  data.reduce((sum, item) => sum + parseFloat(item.total_expenses), 0)
                ).format('0,0') + ' ₭',
            },
          },
        },
      },
    },
    responsive: [
      {
        breakpoint: 480,
        options: { chart: { width: 200 }, legend: { position: 'bottom' } },
      },
    ],
  }),
  
  [labels, data]
);


  return (
    <div id="chart">
      <ReactApexChart options={options} series={series} type="donut" height={350} />
    </div>
  );
};

export default ChartSumYear;
