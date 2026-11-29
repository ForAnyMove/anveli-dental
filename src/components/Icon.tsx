import React from 'react';

import activitySvg from '../assets/icons/activity.svg?raw';
import agentHeadsetSvg from '../assets/icons/agent-headset.svg?raw';
import arrowLeftSvg from '../assets/icons/arrow-left.svg?raw';
import arrowUpSvg from '../assets/icons/arrow-up.svg?raw';
import barChartSvg from '../assets/icons/bar-chart.svg?raw';
import calendarCheckSvg from '../assets/icons/calendar-check.svg?raw';
import calendarSvg from '../assets/icons/calendar.svg?raw';
import checkCheckSvg from '../assets/icons/check-check.svg?raw';
import checkCircleSvg from '../assets/icons/check-circle.svg?raw';
import checkSvg from '../assets/icons/check.svg?raw';
import chevronDownSvg from '../assets/icons/chevron-down.svg?raw';
import clockSvg from '../assets/icons/clock.svg?raw';
import closeSvg from '../assets/icons/close.svg?raw';
import dashboardSvg from '../assets/icons/dashboard.svg?raw';
import fileTextSvg from '../assets/icons/file-text.svg?raw';
import flagSvg from '../assets/icons/flag.svg?raw';
import gripSvg from '../assets/icons/grip.svg?raw';
import helpSvg from '../assets/icons/help.svg?raw';
import infoSvg from '../assets/icons/info.svg?raw';
import lightbulbSvg from '../assets/icons/lightbulb.svg?raw';
import mailSvg from '../assets/icons/mail.svg?raw';
import megaphoneSvg from '../assets/icons/megaphone.svg?raw';
import menuSvg from '../assets/icons/menu.svg?raw';
import messageSvg from '../assets/icons/message.svg?raw';
import moonSvg from '../assets/icons/moon.svg?raw';
import phoneIncomingSvg from '../assets/icons/phone-incoming.svg?raw';
import phoneSvg from '../assets/icons/phone.svg?raw';
import pieChartSvg from '../assets/icons/pie-chart.svg?raw';
import plusSvg from '../assets/icons/plus.svg?raw';
import searchSvg from '../assets/icons/search.svg?raw';
import sendSvg from '../assets/icons/send.svg?raw';
import settingsSvg from '../assets/icons/settings.svg?raw';
import sparkleSvg from '../assets/icons/sparkle.svg?raw';
import starSvg from '../assets/icons/star.svg?raw';
import sunSvg from '../assets/icons/sun.svg?raw';
import templatesSvg from '../assets/icons/templates.svg?raw';
import toothSvg from '../assets/icons/tooth.svg?raw';
import transferSvg from '../assets/icons/transfer.svg?raw';
import usersSvg from '../assets/icons/users.svg?raw';
import volumeSvg from '../assets/icons/volume.svg?raw';
import whatsappSvg from '../assets/icons/whatsapp.svg?raw';
import workflowSvg from '../assets/icons/workflow.svg?raw';

export const ICON_MAP = {
  activity: activitySvg,
  'agent-headset': agentHeadsetSvg,
  'arrow-left': arrowLeftSvg,
  'arrow-up': arrowUpSvg,
  'bar-chart': barChartSvg,
  'calendar-check': calendarCheckSvg,
  calendar: calendarSvg,
  'check-check': checkCheckSvg,
  'check-circle': checkCircleSvg,
  check: checkSvg,
  'chevron-down': chevronDownSvg,
  clock: clockSvg,
  close: closeSvg,
  dashboard: dashboardSvg,
  'file-text': fileTextSvg,
  flag: flagSvg,
  grip: gripSvg,
  help: helpSvg,
  info: infoSvg,
  lightbulb: lightbulbSvg,
  mail: mailSvg,
  megaphone: megaphoneSvg,
  menu: menuSvg,
  message: messageSvg,
  moon: moonSvg,
  'phone-incoming': phoneIncomingSvg,
  phone: phoneSvg,
  'pie-chart': pieChartSvg,
  plus: plusSvg,
  search: searchSvg,
  send: sendSvg,
  settings: settingsSvg,
  sparkle: sparkleSvg,
  star: starSvg,
  sun: sunSvg,
  templates: templatesSvg,
  tooth: toothSvg,
  transfer: transferSvg,
  users: usersSvg,
  volume: volumeSvg,
  whatsapp: whatsappSvg,
  workflow: workflowSvg,
} as const;

export type IconName = keyof typeof ICON_MAP;

interface IconProps {
  name: IconName;
  size?: number | string;
  strokeWidth?: number | string;
  className?: string;
  style?: React.CSSProperties;
}

function extractInnerSvg(rawSvg: string, strokeWidth?: number | string): string {
  const inner = rawSvg
    .replace(/^[\s\S]*?<svg[^>]*>/i, '')
    .replace(/<\/svg>\s*$/i, '')
    .replace(/stroke="#[0-9a-fA-F]{3,8}"/g, 'stroke="currentColor"');

  if (strokeWidth !== undefined) {
    return inner.replace(/stroke-width="[^"]*"/g, `stroke-width="${strokeWidth}"`);
  }
  return inner;
}

export const Icon: React.FC<IconProps> = ({
  name,
  size = 24,
  strokeWidth,
  className,
  style,
}) => {
  const rawSvg = ICON_MAP[name];
  if (!rawSvg) return null;

  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      className={className}
      style={style}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: extractInnerSvg(rawSvg, strokeWidth) }}
    />
  );
};
