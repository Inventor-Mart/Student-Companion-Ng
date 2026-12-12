import { CurriculumTopic } from '../types';
import { LIVESTOCK_JSS_TOPICS } from './nerdc2025LivestockJssData';
import { LIVESTOCK_SS_TOPICS } from './nerdc2025LivestockSsData';
import { LIVESTOCK_OUTLINES_JSS } from './nerdc2025LivestockOutlinesJssData';
import { LIVESTOCK_OUTLINES_SS } from './nerdc2025LivestockOutlinesSsData';
import { CHS_TOPICS } from './nerdc2025ChsData';
import { CHS_OUTLINES } from './nerdc2025ChsOutlinesData';
import { SOCIAL_CIT_TOPICS } from './nerdc2025SocialCitData';
import { SOCIAL_CIT_OUTLINES } from './nerdc2025SocialCitOutlinesData';
import { DIGITAL_TECH_JSS_TOPICS } from './nerdc2025DigitalTechJssData';
import { DIGITAL_TECH_SS_TOPICS } from './nerdc2025DigitalTechSsData';
import { DIGITAL_TECH_OUTLINES_JSS } from './nerdc2025DigitalTechOutlinesJssData';
import { DIGITAL_TECH_OUTLINES_SS } from './nerdc2025DigitalTechOutlinesSsData';
import { TRADE_SOLAR_JSS_TOPICS } from './nerdc2025TradeSolarJssData';
import { TRADE_SOLAR_SS_TOPICS } from './nerdc2025TradeSolarSsData';
import { TRADE_SOLAR_OUTLINES_JSS } from './nerdc2025TradeSolarOutlinesJssData';
import { TRADE_SOLAR_OUTLINES_SS } from './nerdc2025TradeSolarOutlinesSsData';
import { TRADE_GSM_JSS_TOPICS } from './nerdc2025TradeGsmJssData';
import { TRADE_GSM_SS_TOPICS } from './nerdc2025TradeGsmSsData';
import { TRADE_GSM_OUTLINES_JSS } from './nerdc2025TradeGsmOutlinesJssData';
import { TRADE_GSM_OUTLINES_SS } from './nerdc2025TradeGsmOutlinesSsData';
import { TRADE_FASHION_JSS_TOPICS } from './nerdc2025TradeFashionJssData';
import { TRADE_FASHION_SS_TOPICS } from './nerdc2025TradeFashionSsData';
import { TRADE_FASHION_OUTLINES_JSS } from './nerdc2025TradeFashionOutlinesJssData';
import { TRADE_FASHION_OUTLINES_SS } from './nerdc2025TradeFashionOutlinesSsData';
import { TRADE_BEAUTY_JSS_TOPICS } from './nerdc2025TradeBeautyJssData';
import { TRADE_BEAUTY_SS_TOPICS } from './nerdc2025TradeBeautySsData';
import { TRADE_BEAUTY_OUTLINES_JSS } from './nerdc2025TradeBeautyOutlinesJssData';
import { TRADE_BEAUTY_OUTLINES_SS } from './nerdc2025TradeBeautyOutlinesSsData';
import { TRADE_HORT_JSS_TOPICS } from './nerdc2025TradeHortJssData';
import { TRADE_HORT_SS_TOPICS } from './nerdc2025TradeHortSsData';
import { TRADE_HORT_OUTLINES_JSS } from './nerdc2025TradeHortOutlinesJssData';
import { TRADE_HORT_OUTLINES_SS } from './nerdc2025TradeHortOutlinesSsData';

export const NERDC_2025_TOPICS: CurriculumTopic[] = [
  // 1. Livestock Farming (JSS 1–3 & SS 1–3)
  ...LIVESTOCK_JSS_TOPICS,
  ...LIVESTOCK_SS_TOPICS,
  ...LIVESTOCK_OUTLINES_JSS,
  ...LIVESTOCK_OUTLINES_SS,

  // 2. Citizenship and Heritage Studies (CHS) (SS 1–3)
  ...CHS_TOPICS,
  ...CHS_OUTLINES,

  // 3. Social and Citizenship Studies (JSS 1–3)
  ...SOCIAL_CIT_TOPICS,
  ...SOCIAL_CIT_OUTLINES,

  // 4. Digital Technologies (JSS 1–3 & SS 1–3)
  ...DIGITAL_TECH_JSS_TOPICS,
  ...DIGITAL_TECH_SS_TOPICS,
  ...DIGITAL_TECH_OUTLINES_JSS,
  ...DIGITAL_TECH_OUTLINES_SS,

  // 5. Solar PV Installation and Maintenance (JSS 1–3 & SS 1–3)
  ...TRADE_SOLAR_JSS_TOPICS,
  ...TRADE_SOLAR_SS_TOPICS,
  ...TRADE_SOLAR_OUTLINES_JSS,
  ...TRADE_SOLAR_OUTLINES_SS,

  // 6. Computer Hardware and GSM Repairs (JSS 1–3 & SS 1–3)
  ...TRADE_GSM_JSS_TOPICS,
  ...TRADE_GSM_SS_TOPICS,
  ...TRADE_GSM_OUTLINES_JSS,
  ...TRADE_GSM_OUTLINES_SS,

  // 7. Fashion Design and Garment Making (JSS 1–3 & SS 1–3)
  ...TRADE_FASHION_JSS_TOPICS,
  ...TRADE_FASHION_SS_TOPICS,
  ...TRADE_FASHION_OUTLINES_JSS,
  ...TRADE_FASHION_OUTLINES_SS,

  // 8. Beauty and Cosmetology (JSS 1–3 & SS 1–3)
  ...TRADE_BEAUTY_JSS_TOPICS,
  ...TRADE_BEAUTY_SS_TOPICS,
  ...TRADE_BEAUTY_OUTLINES_JSS,
  ...TRADE_BEAUTY_OUTLINES_SS,

  // 9. Horticulture and Crop Production (JSS 1–3 & SS 1–3)
  ...TRADE_HORT_JSS_TOPICS,
  ...TRADE_HORT_SS_TOPICS,
  ...TRADE_HORT_OUTLINES_JSS,
  ...TRADE_HORT_OUTLINES_SS
];
