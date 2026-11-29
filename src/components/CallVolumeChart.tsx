import React, { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
import { MOCK_CHART_VOLUME } from '../data/mockData';
import { useApp } from '../context/AppContext';

export const CallVolumeChart: React.FC = () => {
  const { theme, lang, t } = useApp();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartRef = useRef<Chart | null>(null);

  useEffect(() => {
    const ctx = canvasRef.current;
    if (!ctx) return;

    if (chartRef.current) {
      chartRef.current.destroy();
      chartRef.current = null;
    }

    const styles = getComputedStyle(document.documentElement);
    const primary = styles.getPropertyValue('--primary-500').trim() || '#5B6BFF';
    const sky = styles.getPropertyValue('--accent-blue').trim() || '#4CB8F6';
    const coral = styles.getPropertyValue('--chart-followup').trim() || '#EE60C0';
    const muted = styles.getPropertyValue('--text-secondary').trim() || '#646C92';
    const grid = styles.getPropertyValue('--neutral-gray-200').trim() || 'rgba(111,120,200,0.11)';

    const gapPlugin = {
      id: 'stackedBarGap',
      beforeDatasetsDraw(chart: Chart) {
        const gap = 4;
        const datasetCount = chart.data.datasets.length;
        for (let di = 1; di < datasetCount; di++) {
          const meta = chart.getDatasetMeta(di);
          if (!meta || meta.hidden) continue;
          meta.data.forEach((bar: any) => {
            if (bar._origBase === undefined) {
              bar._origBase = bar.base;
            }
            const top = Math.min(bar.y, bar._origBase);
            const bottom = Math.max(bar.y, bar._origBase);
            if (bottom - top > gap + 6) {
              bar.base = bottom - gap;
            }
          });
        }
      },
      afterDatasetsDraw(chart: Chart) {
        const datasetCount = chart.data.datasets.length;
        for (let di = 1; di < datasetCount; di++) {
          const meta = chart.getDatasetMeta(di);
          if (!meta || meta.hidden) continue;
          meta.data.forEach((bar: any) => {
            if (bar._origBase !== undefined) {
              bar.base = bar._origBase;
              delete bar._origBase;
            }
          });
        }
      },
    };

    chartRef.current = new Chart(ctx, {
      type: 'bar',
      plugins: [gapPlugin],
      data: {
        labels: MOCK_CHART_VOLUME.dayKeys.map((k) => t(k)),
        datasets: [
          {
            label: t('chart_appt'),
            data: MOCK_CHART_VOLUME.appointments,
            backgroundColor: primary,
            borderRadius: { topLeft: 7, topRight: 7, bottomLeft: 7, bottomRight: 7 },
            borderSkipped: false,
            barPercentage: 0.45,
            categoryPercentage: 0.72,
            stack: 's',
          },
          {
            label: t('chart_transfers'),
            data: MOCK_CHART_VOLUME.transfers,
            backgroundColor: sky,
            borderRadius: { topLeft: 7, topRight: 7, bottomLeft: 7, bottomRight: 7 },
            borderSkipped: false,
            barPercentage: 0.45,
            categoryPercentage: 0.72,
            stack: 's',
          },
          {
            label: t('chart_followup'),
            data: MOCK_CHART_VOLUME.followUp,
            backgroundColor: coral,
            borderRadius: { topLeft: 7, topRight: 7, bottomLeft: 7, bottomRight: 7 },
            borderSkipped: false,
            barPercentage: 0.45,
            categoryPercentage: 0.72,
            stack: 's',
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              color: muted,
              font: {
                family: "'Plus Jakarta Sans', 'Manrope', sans-serif",
                size: 12,
                weight: 600,
              },
              usePointStyle: true,
              pointStyle: 'circle',
              boxWidth: 7,
              boxHeight: 7,
              padding: 18,
            },
          },
        },
        scales: {
          x: {
            stacked: true,
            grid: { display: false },
            ticks: {
              color: muted,
              font: {
                family: "'Plus Jakarta Sans', 'Manrope', sans-serif",
                size: 11,
                weight: 600,
              },
            },
          },
          y: {
            stacked: true,
            grid: { color: grid },
            border: { display: false },
            ticks: {
              color: muted,
              font: {
                family: "'Plus Jakarta Sans', 'Manrope', sans-serif",
                size: 11,
              },
              padding: 6,
            },
          },
        },
      },
    });

    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
        chartRef.current = null;
      }
    };
  }, [theme, lang]);

  return (
    <div style={{ height: 240 }}>
      <canvas ref={canvasRef} />
    </div>
  );
};
