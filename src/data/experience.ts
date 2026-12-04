import type { Localized } from '@/i18n';

export interface ExperienceHighlight {
  /** Bold lead-in, e.g. the product name. */
  lead?: string;
  text: Localized;
}

export interface Experience {
  period: Localized;
  organization: Localized;
  role: Localized;
  summary?: Localized;
  highlights: ExperienceHighlight[];
}

export const experiences: Experience[] = [
  {
    period: { en: '03/2026 – present', vi: '03/2026 – hiện tại' },
    organization: { en: 'AntBuddy JSC', vi: 'AntBuddy JSC' },
    role: { en: 'Frontend Developer', vi: 'Frontend Developer' },
    summary: {
      en: 'Working on a production CRM omni-channel mobile app (iOS + Android) used by customer support teams.',
      vi: 'Phát triển ứng dụng CRM omni-channel mobile production (iOS + Android) dành cho các đội chăm sóc khách hàng.',
    },
    highlights: [
      {
        lead: 'CRM Mobile App',
        text: {
          en: '— call system (VoIP/PJSIP, CRM call history, customer name display); resolved FCM/Novu push token lifecycle across login, logout, and account switching; TikTok channel integration (messaging, filters, lead Q&A rendering); omni-channel inbox action menu (channel-aware reply/forward, copy text); Tickets screen navigation.',
          vi: '— hệ thống cuộc gọi (VoIP/PJSIP, lịch sử cuộc gọi CRM, hiển thị tên khách hàng); xử lý vòng đời token FCM/Novu khi đăng nhập, đăng xuất và chuyển tài khoản; tích hợp kênh TikTok (nhắn tin, bộ lọc, hiển thị Q&A của lead); menu thao tác hộp thư omni-channel (trả lời/chuyển tiếp theo kênh, sao chép văn bản); điều hướng màn hình Tickets.',
        },
      },
      {
        lead: 'Automation Test Framework',
        text: {
          en: '(Playwright + Appium + WebDriverIO) — built 83 UAT specs for Zalo OA FlowBot on real iOS/Android devices, covering onboarding, bot flows, and CRM API; dual-layer verification (UI + backend API); OCR via Tesseract.js for screenshot text extraction; custom utility modules for keyword matching, Vietnamese text normalization, and platform-specific UI handling; report pipeline (HTML, Excel, dashboard, ZIP).',
          vi: '(Playwright + Appium + WebDriverIO) — viết 83 UAT spec cho Zalo OA FlowBot trên thiết bị iOS/Android thật, bao phủ onboarding, bot flow và API CRM; xác minh hai lớp (UI + API backend); OCR bằng Tesseract.js để trích văn bản từ ảnh chụp màn hình; module tiện ích cho so khớp từ khoá, chuẩn hoá tiếng Việt và xử lý UI theo nền tảng; pipeline báo cáo (HTML, Excel, dashboard, ZIP).',
        },
      },
    ],
  },
  {
    period: { en: '03/2025 – 12/2025', vi: '03/2025 – 12/2025' },
    organization: { en: 'Platinum Technology', vi: 'Platinum Technology' },
    role: { en: 'Frontend Developer Intern', vi: 'Thực tập sinh Frontend' },
    summary: {
      en: 'Shipped React and React Native features across four client products. Closed 80+ QC issues; reported crash rate dropped by 40% on the main social product.',
      vi: 'Phát triển tính năng React và React Native cho bốn sản phẩm khách hàng. Xử lý hơn 80 issue QC; tỉ lệ crash của sản phẩm mạng xã hội chính giảm 40%.',
    },
    highlights: [
      {
        lead: 'Linora',
        text: {
          en: '(social) — resolved UI state and crash issues; implemented media upload, realtime like/comment, social connection, and Zalo OTP authentication.',
          vi: '(mạng xã hội) — xử lý lỗi UI state và crash; phát triển upload media, like/comment realtime, kết nối xã hội và xác thực Zalo OTP.',
        },
      },
      {
        lead: 'Gas Thánh Gióng',
        text: {
          en: '(operations) — built mobile technician workflows and OTP identity verification; deployed realtime KTV location tracking and Firebase Cloud Messaging for order-status push notifications.',
          vi: '(vận hành) — xây dựng luồng nghiệp vụ mobile cho kỹ thuật viên và xác minh danh tính bằng OTP; triển khai theo dõi vị trí KTV realtime và Firebase Cloud Messaging cho thông báo trạng thái đơn hàng.',
        },
      },
      {
        lead: 'Event Flow',
        text: {
          en: '(events) — fullstack feature work with React.js + Node.js; built QR check-in flow, submission management, and automatic digital invitation generation.',
          vi: '(sự kiện) — phát triển tính năng fullstack với React.js + Node.js; xây dựng luồng check-in QR, quản lý bài nộp và tự động tạo thiệp mời điện tử.',
        },
      },
      {
        lead: 'Kyn Group',
        text: {
          en: '(internal tools) — integrated Rocket.Chat API for in-app chat; managed conversation state with Redux Toolkit for large-volume message handling.',
          vi: '(công cụ nội bộ) — tích hợp Rocket.Chat API cho chat trong app; quản lý state hội thoại bằng Redux Toolkit để xử lý lượng tin nhắn lớn.',
        },
      },
    ],
  },
  {
    period: { en: '11/2026 – present', vi: '11/2026 – hiện tại' },
    organization: { en: 'Personal project', vi: 'Dự án cá nhân' },
    role: {
      en: 'Greenly Market — Fresh Grocery E-commerce',
      vi: 'Greenly Market — Thương mại điện tử thực phẩm tươi',
    },
    highlights: [
      {
        text: {
          en: 'Built a same-day grocery delivery site end-to-end with Next.js 16, TypeScript, Prisma, and PostgreSQL, deployed on Vercel.',
          vi: 'Xây dựng trọn vẹn website giao thực phẩm trong ngày với Next.js 16, TypeScript, Prisma và PostgreSQL, deploy trên Vercel.',
        },
      },
      {
        text: {
          en: 'Implemented checkout with delivery slots, coupons, COD and online payment, phone OTP, role-based admin, seller and driver portals.',
          vi: 'Phát triển checkout theo khung giờ giao, coupon, COD và thanh toán online, OTP điện thoại, admin phân quyền, kênh người bán và tài xế.',
        },
      },
      {
        text: {
          en: 'Covered with ~975 unit and ~270 integration tests (Vitest) plus Playwright e2e in GitHub Actions CI.',
          vi: 'Bao phủ bằng ~975 unit test, ~270 integration test (Vitest) và e2e Playwright trong CI GitHub Actions.',
        },
      },
    ],
  },
];
