const STORAGE_BILLS_KEY = "taobao_payment_bills_v1";
const STORAGE_SEEDED_KEY = "taobao_payment_bills_seeded_v1";
const STORAGE_SHOPS_KEY = "taobao_payment_shops_v1";
const STORAGE_SHOPS_SEEDED_KEY = "taobao_payment_shops_seeded_v1";
const STORAGE_RUBY30_MIGRATED_KEY = "taobao_shops_ruby30_added_v1";
const STORAGE_RUBY30_ORDER_ADDED_KEY = "taobao_ruby30_order_added_v1";
const STORAGE_RUBY30_TWO_ORDERS_KEY = "taobao_ruby30_two_orders_202612_v1";
const STORAGE_ORDER_NUMBERS_NORMALIZED_KEY = "taobao_order_numbers_normalized_v1";
const STORAGE_THEME_KEY = "taobao_payment_theme_v1";

const STATUS_META = {
  success: { label: "交易成功", pillClass: "status-success" },
  pending: { label: "待付款", pillClass: "status-pending" },
  refunded: { label: "已退款", pillClass: "status-refunded" },
};

const AVATAR_COLORS = [
  "#ff5000",
  "#1677ff",
  "#00b578",
  "#722ed1",
  "#eb2f96",
  "#fa8c16",
];

const rootEl = document.documentElement;
const themeToggleBtn = document.getElementById("theme-toggle");
const themeMetaEl = document.querySelector('meta[name="theme-color"]');
const modeBadgeEl = document.getElementById("mode-badge");
const networkBadgeEl = document.getElementById("network-badge");

const monthFilterEl = document.getElementById("month-filter");
const summaryTotalCountEl = document.getElementById("summary-total-count");
const summarySpendAmountEl = document.getElementById("summary-spend-amount");
const summaryPendingInfoEl = document.getElementById("summary-pending-info");
const summaryRefundInfoEl = document.getElementById("summary-refund-info");

const statusTabsEl = document.getElementById("status-tabs");
const searchInputEl = document.getElementById("search-input");
const filteredCountEl = document.getElementById("filtered-count");
const billsListEl = document.getElementById("bills-list");

const emptyStateEl = document.getElementById("empty-state");
const emptyTitleEl = document.getElementById("empty-title");
const emptyDescEl = document.getElementById("empty-desc");
const emptyAddBtn = document.getElementById("empty-add-btn");
const loadSampleBtn = document.getElementById("load-sample-btn");

const openShopsBtn = document.getElementById("open-shops-btn");
const openAddBtn = document.getElementById("open-add-btn");
const exportJsonBtn = document.getElementById("export-json-btn");
const importJsonBtn = document.getElementById("import-json-btn");
const importFileInput = document.getElementById("import-file-input");
const exportCsvBtn = document.getElementById("export-csv-btn");
const resetSampleBtn = document.getElementById("reset-sample-btn");
const installBtnEl = document.getElementById("install-btn");
const toastEl = document.getElementById("toast");

// 详情视图元素
const detailDialogEl = document.getElementById("detail-dialog");
const detailBackBtn = document.getElementById("detail-back-btn");
const detailPageTitleEl = document.getElementById("detail-page-title");
const detailMoreBtn = document.getElementById("detail-more-btn");
const detailMoreMenuEl = document.getElementById("detail-more-menu");
const detailShopAvatarEl = document.getElementById("detail-shop-avatar");
const detailShopAvatarFallbackEl = document.getElementById("detail-shop-avatar-fallback");
const detailMerchantEl = document.getElementById("detail-merchant");
const detailVisitShopEl = document.getElementById("detail-visit-shop");
const detailThumbEl = document.getElementById("detail-thumb");
const detailThumbFallbackEl = document.getElementById("detail-thumb-fallback");
const detailThumbImgEl = document.getElementById("detail-thumb-img");
const detailItemTitleEl = document.getElementById("detail-item-title");
const detailItemSubEl = document.getElementById("detail-item-sub");
const detailReturnTagEl = document.getElementById("detail-return-tag");
const detailInlineActualEl = document.getElementById("detail-inline-actual");
const detailUnitPriceEl = document.getElementById("detail-unit-price");
const detailAftersaleRowEl = document.getElementById("detail-aftersale-row");
const detailAftersaleBtn = document.getElementById("detail-aftersale-btn");
const detailRecommendBarEl = document.getElementById("detail-recommend-bar");
const detailPriceBreakdownEl = document.getElementById("detail-price-breakdown");
const detailOriginalPriceEl = document.getElementById("detail-original-price");
const detailDiscountRowEl = document.getElementById("detail-discount-row");
const detailDiscountEl = document.getElementById("detail-discount");
const detailShippingRowEl = document.getElementById("detail-shipping-row");
const detailShippingEl = document.getElementById("detail-shipping");
const detailPayLabelEl = document.getElementById("detail-pay-label");
const detailActualPayEl = document.getElementById("detail-actual-pay");
const detailPriceDetailBtn = document.getElementById("detail-price-detail-btn");
const detailPaymentMethodEl = document.getElementById("detail-payment-method");
const detailInfoToggleBtn = document.getElementById("detail-info-toggle");
const detailInfoCountEl = document.getElementById("detail-info-count");
const detailInfoExtraEl = document.getElementById("detail-info-extra");
const detailOrderNoEl = document.getElementById("detail-order-no");
const detailMerchantNoEl = document.getElementById("detail-merchant-no");
const detailCreateTimeEl = document.getElementById("detail-create-time");
const detailPayTimeRowEl = document.getElementById("detail-pay-time-row");
const detailPayTimeEl = document.getElementById("detail-pay-time");
const detailShipTimeRowEl = document.getElementById("detail-ship-time-row");
const detailShipTimeEl = document.getElementById("detail-ship-time");
const detailFinishTimeRowEl = document.getElementById("detail-finish-time-row");
const detailFinishTimeEl = document.getElementById("detail-finish-time");
const detailSnapshotTextEl = document.getElementById("detail-snapshot-text");
const detailNoteEl = document.getElementById("detail-note");
const copyOrderBtn = document.getElementById("copy-order-btn");
const copyMerchantNoBtn = document.getElementById("copy-merchant-no-btn");
const detailServiceBtn = document.getElementById("detail-service-btn");
const detailDeleteBtn = document.getElementById("detail-delete-btn");
const detailSecondaryBtn = document.getElementById("detail-secondary-btn");
const detailStatusActionBtn = document.getElementById("detail-status-action-btn");

// 表单弹窗元素
const billDialogEl = document.getElementById("bill-dialog");
const dialogTitleEl = document.getElementById("dialog-title");
const billFormEl = document.getElementById("bill-form");
const closeDialogBtn = document.getElementById("close-dialog-btn");
const cancelDialogBtn = document.getElementById("cancel-dialog-btn");
const billIdInput = document.getElementById("bill-id-input");
const billShopProductSelect = document.getElementById("bill-shop-product-select");
const billMerchantInput = document.getElementById("bill-merchant-input");
const billTitleInput = document.getElementById("bill-title-input");
const billImageFallbackEl = document.getElementById("bill-image-fallback");
const billImagePreviewImgEl = document.getElementById("bill-image-preview-img");
const billChooseImageBtn = document.getElementById("bill-choose-image-btn");
const billClearImageBtn = document.getElementById("bill-clear-image-btn");
const billImageFileInput = document.getElementById("bill-image-file-input");
const billImageUrlInput = document.getElementById("bill-image-url-input");
const billAmountInput = document.getElementById("bill-amount-input");
const billStatusInput = document.getElementById("bill-status-input");
const billOriginalInput = document.getElementById("bill-original-input");
const billDiscountInput = document.getElementById("bill-discount-input");
const billShippingInput = document.getElementById("bill-shipping-input");
const billMethodInput = document.getElementById("bill-method-input");
const billTimeInput = document.getElementById("bill-time-input");
const billPayeeFullInput = document.getElementById("bill-payee-full-input");
const billOrderNoInput = document.getElementById("bill-order-no-input");
const billMerchantNoInput = document.getElementById("bill-merchant-no-input");
const billNoteInput = document.getElementById("bill-note-input");

// 店铺管理与商品管理元素
const shopDialogEl = document.getElementById("shop-dialog");
const shopBackBtn = document.getElementById("shop-back-btn");
const openAddShopBtn = document.getElementById("open-add-shop-btn");
const emptyAddShopBtn = document.getElementById("empty-add-shop-btn");
const shopsListEl = document.getElementById("shops-list");
const shopsEmptyEl = document.getElementById("shops-empty");

const shopFormDialogEl = document.getElementById("shop-form-dialog");
const shopFormTitleEl = document.getElementById("shop-form-title");
const shopFormEl = document.getElementById("shop-form");
const closeShopFormBtn = document.getElementById("close-shop-form-btn");
const cancelShopFormBtn = document.getElementById("cancel-shop-form-btn");
const shopIdInput = document.getElementById("shop-id-input");
const shopNameInput = document.getElementById("shop-name-input");
const shopTagInput = document.getElementById("shop-tag-input");
const shopPayeeInput = document.getElementById("shop-payee-input");
const shopAvatarFallbackEl = document.getElementById("shop-avatar-fallback");
const shopAvatarPreviewImgEl = document.getElementById("shop-avatar-preview-img");
const shopChooseAvatarBtn = document.getElementById("shop-choose-avatar-btn");
const shopClearAvatarBtn = document.getElementById("shop-clear-avatar-btn");
const shopAvatarFileInput = document.getElementById("shop-avatar-file-input");
const shopAvatarUrlInput = document.getElementById("shop-avatar-url-input");

const productFormDialogEl = document.getElementById("product-form-dialog");
const productFormTitleEl = document.getElementById("product-form-title");
const productFormEl = document.getElementById("product-form");
const closeProductFormBtn = document.getElementById("close-product-form-btn");
const cancelProductFormBtn = document.getElementById("cancel-product-form-btn");
const productShopIdInput = document.getElementById("product-shop-id-input");
const productIdInput = document.getElementById("product-id-input");
const productTitleInput = document.getElementById("product-title-input");
const productPriceInput = document.getElementById("product-price-input");
const productSpecInput = document.getElementById("product-spec-input");
const productImageFallbackEl = document.getElementById("product-image-fallback");
const productImagePreviewImgEl = document.getElementById("product-image-preview-img");
const productChooseImageBtn = document.getElementById("product-choose-image-btn");
const productClearImageBtn = document.getElementById("product-clear-image-btn");
const productImageFileInput = document.getElementById("product-image-file-input");
const productImageUrlInput = document.getElementById("product-image-url-input");

let bills = [];
let shops = [];
let activeStatus = "all";
let selectedMonth = "all";
let searchQuery = "";
let activeDetailId = null;
let pendingFormImage = "";
let pendingShopAvatar = "";
let pendingProductImage = "";
let detailInfoExpanded = true;
let detailPriceExpanded = false;
let deferredPrompt = null;
let toastTimer = null;

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.add("hidden");
  }, 2200);
}

function pad2(n) {
  return String(n).padStart(2, "0");
}

function toDatetimeLocalValue(date = new Date()) {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(
    date.getDate()
  )}T${pad2(date.getHours())}:${pad2(date.getMinutes())}`;
}

function formatTradeTime(isoOrLocal) {
  const normalized = String(isoOrLocal || "").replace(" ", "T");
  const date = new Date(normalized);
  if (Number.isNaN(date.getTime())) return String(isoOrLocal || "-");
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(
    date.getDate()
  )} ${pad2(date.getHours())}:${pad2(date.getMinutes())}:${pad2(
    date.getSeconds()
  )}`;
}

function formatShortTime(isoOrLocal) {
  const normalized = String(isoOrLocal || "").replace(" ", "T");
  const date = new Date(normalized);
  if (Number.isNaN(date.getTime())) return "";
  return `${pad2(date.getMonth() + 1)}-${pad2(date.getDate())} ${pad2(
    date.getHours()
  )}:${pad2(date.getMinutes())}`;
}

function getMonthKey(isoOrLocal) {
  const full = formatTradeTime(isoOrLocal);
  return /^\d{4}-\d{2}/.test(full) ? full.slice(0, 7) : "";
}

function formatMoney(amount) {
  const num = Number(amount) || 0;
  return `¥${num.toLocaleString("zh-CN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function formatTaobaoNumber(amount) {
  const num = Math.round((Number(amount) || 0) * 100) / 100;
  return String(num);
}

function formatTaobaoMoney(amount) {
  return `¥${formatTaobaoNumber(amount)}`;
}

function formatPlainMoney(amount) {
  return (Number(amount) || 0).toFixed(2);
}

function pickAvatarColor(name) {
  const str = String(name || "淘");
  let hash = 0;
  for (let i = 0; i < str.length; i += 1) {
    hash = (hash * 31 + str.charCodeAt(i)) % 997;
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

function randomDigits(len) {
  let out = "";
  for (let i = 0; i < len; i += 1) {
    out += Math.floor(Math.random() * 10);
  }
  return out;
}

function getYmdFromTradeTime(tradeTime) {
  const normalized = String(tradeTime || "").replace(" ", "T");
  const date = new Date(normalized);
  if (!Number.isNaN(date.getTime())) {
    return `${date.getFullYear()}${pad2(date.getMonth() + 1)}${pad2(
      date.getDate()
    )}`;
  }
  const m = String(tradeTime || "").match(/(\d{4})-(\d{2})-(\d{2})/);
  if (m) return `${m[1]}${m[2]}${m[3]}`;
  const now = new Date();
  return `${now.getFullYear()}${pad2(now.getMonth() + 1)}${pad2(now.getDate())}`;
}

function generateOrderNo() {
  const firstDigits = ["2", "3", "4", "5"];
  const first = firstDigits[Math.floor(Math.random() * firstDigits.length)];
  return `${first}${randomDigits(18)}`;
}

function generateMerchantOrderNo(tradeTime) {
  const ymd = getYmdFromTradeTime(tradeTime);
  return `${ymd}220011${randomDigits(14)}`;
}

function applyTheme(theme) {
  const isDark = theme === "dark";
  rootEl.setAttribute("data-theme", isDark ? "dark" : "light");
  themeToggleBtn.textContent = isDark ? "☀️" : "🌙";
  if (themeMetaEl) {
    themeMetaEl.setAttribute("content", isDark ? "#1b1d21" : "#ffffff");
  }
  localStorage.setItem(STORAGE_THEME_KEY, isDark ? "dark" : "light");
}

function initTheme() {
  const saved = localStorage.getItem(STORAGE_THEME_KEY);
  applyTheme(saved === "dark" ? "dark" : "light");
  themeToggleBtn.addEventListener("click", () => {
    const current = rootEl.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });
}

function updateEnvironmentBadges() {
  const isStandalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;

  modeBadgeEl.textContent = isStandalone ? "桌面程序" : "浏览器";
  modeBadgeEl.className = `mini-badge ${
    isStandalone ? "is-standalone" : ""
  }`.trim();

  if (navigator.onLine) {
    networkBadgeEl.textContent = "在线";
    networkBadgeEl.className = "mini-badge is-online";
  } else {
    networkBadgeEl.textContent = "离线";
    networkBadgeEl.className = "mini-badge is-offline";
  }
}

function isSafeImageSrc(value) {
  const src = String(value || "").trim();
  if (!src) return false;
  return (
    src.startsWith("data:image/") ||
    src.startsWith("https://") ||
    src.startsWith("http://") ||
    src.startsWith("./icons/")
  );
}

function compressImageFile(file) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith("image/")) {
      reject(new Error("请选择图片文件"));
      return;
    }
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      try {
        const maxSide = 240;
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("浏览器不支持图片处理"));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.8);
        resolve(dataUrl);
      } catch (err) {
        reject(err);
      } finally {
        URL.revokeObjectURL(objectUrl);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("图片读取失败"));
    };
    img.src = objectUrl;
  });
}

function renderThumbPlaceholder(el, label) {
  el.innerHTML = "";
  const wrap = document.createElement("div");
  wrap.className = "tb-thumb-placeholder";
  wrap.innerHTML =
    '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>';
  const span = document.createElement("span");
  span.textContent = String(label || "商品").slice(0, 6);
  wrap.appendChild(span);
  el.appendChild(wrap);
}

function guessPresetImage(merchant, title) {
  const hay = `${merchant || ""} ${title || ""}`.toLowerCase();
  if (hay.includes("google") || hay.includes("ruby30")) {
    return "./icons/product-google-play.svg";
  }
  if (hay.includes("礼品卡") || hay.includes("达不溜")) {
    return "./icons/product-apple-card.svg";
  }
  if (hay.includes("维达") || hay.includes("洗衣液") || hay.includes("天猫超市")) {
    return "./icons/product-tmall-daily.svg";
  }
  if (hay.includes("airpods")) {
    return "./icons/product-airpods.svg";
  }
  if (hay.includes("摇粒绒") || hay.includes("优衣库")) {
    return "./icons/product-uniqlo.svg";
  }
  return "";
}

function sanitizeBill(raw) {
  if (!raw || typeof raw !== "object") return null;
  const merchant = String(raw.merchant || "").trim();
  const title = String(raw.title || "").trim();
  const amount = Number(raw.amount);
  if (!merchant || !title || Number.isNaN(amount) || amount < 0) {
    return null;
  }

  const roundedAmount = Math.round(amount * 100) / 100;
  const discount = Math.max(0, Math.round((Number(raw.discount) || 0) * 100) / 100);
  const shipping = Math.max(0, Math.round((Number(raw.shipping) || 0) * 100) / 100);
  const rawOriginal = Number(raw.originalPrice);
  const originalPrice =
    !Number.isNaN(rawOriginal) && rawOriginal > 0
      ? Math.round(rawOriginal * 100) / 100
      : Math.round(Math.max(0, roundedAmount + discount - shipping) * 100) / 100;

  const status = ["success", "pending", "refunded"].includes(raw.status)
    ? raw.status
    : "success";

  const tradeTime = raw.tradeTime
    ? String(raw.tradeTime).trim()
    : toDatetimeLocalValue();

  return {
    id: String(raw.id || `${Date.now()}-${Math.random().toString(16).slice(2, 8)}`),
    merchant,
    title,
    amount: roundedAmount,
    originalPrice,
    discount,
    shipping,
    status,
    paymentMethod: String(raw.paymentMethod || "花呗").trim() || "花呗",
    category: String(raw.category || "淘宝购物").trim() || "淘宝购物",
    payeeFull: String(raw.payeeFull || merchant).trim() || merchant,
    tradeTime,
    orderNo: String(raw.orderNo || "").trim() || generateOrderNo(),
    merchantOrderNo:
      String(raw.merchantOrderNo || "").trim() ||
      generateMerchantOrderNo(tradeTime),
    itemImage: isSafeImageSrc(raw.itemImage) ? String(raw.itemImage).trim() : "",
    note: String(raw.note || "").trim(),
  };
}

function createSampleBills() {
  const now = Date.now();
  const t1 = toDatetimeLocalValue(new Date(now - 2 * 3600 * 1000));
  const t2 = toDatetimeLocalValue(new Date(now - 26 * 3600 * 1000));
  const t3 = toDatetimeLocalValue(new Date(now - 5 * 86400 * 1000));

  return [
    {
      merchant: "ruby30的小店",
      title: "GOOGLE （代）",
      amount: 1505.3,
      originalPrice: 1505.3,
      discount: 0,
      shipping: 0,
      status: "pending",
      paymentMethod: "支付宝",
      payeeFull: "ruby30的小店",
      tradeTime: t1,
      orderNo: "5127979033337100032",
      merchantOrderNo: generateMerchantOrderNo(t1),
      itemImage: "./icons/product-google-play.svg",
      note: "7天无理由退货",
    },
    {
      merchant: "达不溜ios礼品卡",
      title: "苹果商店美区苹果礼品卡iphone充值",
      amount: 1540.0,
      originalPrice: 1541.0,
      discount: 1.0,
      shipping: 0,
      status: "success",
      paymentMethod: "支付宝",
      payeeFull: "达不溜ios礼品卡",
      tradeTime: t2,
      orderNo: "3316551315142002589",
      merchantOrderNo: generateMerchantOrderNo(t2),
      itemImage: "./icons/product-apple-card.svg",
      note: "DLC拓展11;英语",
    },
    {
      merchant: "天猫超市",
      title: "维达抽纸整箱24包 + 蓝月亮洗衣液组合装",
      amount: 89.9,
      originalPrice: 119.9,
      discount: 30.0,
      shipping: 0,
      status: "success",
      paymentMethod: "余额宝",
      payeeFull: "浙江天猫技术有限公司（天猫超市）",
      tradeTime: t3,
      orderNo: "2701817040230004377",
      merchantOrderNo: generateMerchantOrderNo(t3),
      itemImage: "./icons/product-tmall-daily.svg",
      note: "88VIP 95折叠加消费券优惠",
    },
  ]
    .map(sanitizeBill)
    .filter(Boolean);
}

function loadBills() {
  try {
    const raw = localStorage.getItem(STORAGE_BILLS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.map(sanitizeBill).filter(Boolean);
      }
    }
    if (!localStorage.getItem(STORAGE_SEEDED_KEY)) {
      const seeded = createSampleBills();
      localStorage.setItem(STORAGE_SEEDED_KEY, "1");
      localStorage.setItem(STORAGE_BILLS_KEY, JSON.stringify(seeded));
      return seeded;
    }
    return [];
  } catch {
    return [];
  }
}

function saveBills() {
  try {
    localStorage.setItem(STORAGE_SEEDED_KEY, "1");
    localStorage.setItem(STORAGE_BILLS_KEY, JSON.stringify(bills));
    return true;
  } catch {
    showToast("本地存储空间不足，请精简账单或使用图片链接");
    return false;
  }
}

function sanitizeProduct(raw) {
  if (!raw || typeof raw !== "object") return null;
  const title = String(raw.title || "").trim();
  const price = Number(raw.price);
  if (!title || Number.isNaN(price) || price < 0) return null;
  return {
    id: String(raw.id || `prod-${Date.now()}-${Math.random().toString(16).slice(2, 7)}`),
    title,
    price: Math.round(price * 100) / 100,
    spec: String(raw.spec || "").trim(),
    image: isSafeImageSrc(raw.image) ? String(raw.image).trim() : "",
  };
}

function sanitizeShop(raw) {
  if (!raw || typeof raw !== "object") return null;
  const name = String(raw.name || "").trim();
  if (!name) return null;
  const tag = raw.tag === "天猫" ? "天猫" : "淘宝";
  const products = Array.isArray(raw.products)
    ? raw.products.map(sanitizeProduct).filter(Boolean)
    : [];
  return {
    id: String(raw.id || `shop-${Date.now()}-${Math.random().toString(16).slice(2, 7)}`),
    name,
    tag,
    avatar: isSafeImageSrc(raw.avatar) ? String(raw.avatar).trim() : "",
    payeeFull: String(raw.payeeFull || name).trim() || name,
    products,
  };
}

function createSampleShops() {
  return [
    {
      id: "shop-ruby30",
      name: "ruby30的小店",
      tag: "淘宝",
      avatar: "",
      payeeFull: "ruby30的小店",
      products: [
        {
          id: "prod-ruby30-google",
          title: "GOOGLE （代）",
          price: 1505.3,
          spec: "7天无理由退货",
          image: "./icons/product-google-play.svg",
        },
        {
          id: "prod-ruby30-giftcard",
          title: "Google Play 礼品卡代充",
          price: 680.0,
          spec: "美区/港区代充 · 7天无理由退货",
          image: "./icons/product-google-play.svg",
        },
      ],
    },
    {
      id: "shop-dabliu-ios",
      name: "达不溜ios礼品卡",
      tag: "淘宝",
      avatar: "",
      payeeFull: "达不溜ios礼品卡",
      products: [
        {
          id: "prod-apple-200usd",
          title: "苹果商店美区苹果礼品卡iphone充值",
          price: 1541.0,
          spec: "DLC拓展11;英语",
          image: "./icons/product-apple-card.svg",
        },
      ],
    },
    {
      id: "shop-tmall-market",
      name: "天猫超市",
      tag: "天猫",
      avatar: "",
      payeeFull: "浙江天猫技术有限公司（天猫超市）",
      products: [
        {
          id: "prod-vinda",
          title: "维达抽纸整箱24包 + 蓝月亮洗衣液组合装",
          price: 119.9,
          spec: "88VIP 95折日常囤货装",
          image: "./icons/product-tmall-daily.svg",
        },
      ],
    },
  ]
    .map(sanitizeShop)
    .filter(Boolean);
}

function backfillImagesForLoadedData() {
  let shopChanged = false;
  shops.forEach((shop) => {
    shop.products.forEach((prod) => {
      if (!prod.image) {
        const preset = guessPresetImage(shop.name, prod.title);
        if (preset) {
          prod.image = preset;
          shopChanged = true;
        }
      }
    });
  });
  if (shopChanged) saveShops();

  let billChanged = false;
  bills.forEach((bill) => {
    if (!bill.itemImage) {
      const shop = shops.find((s) => s.name === bill.merchant);
      const exactProd =
        shop && shop.products.find((p) => p.title === bill.title && p.image);
      const firstProd = shop && shop.products.find((p) => p.image);
      const matched =
        (exactProd && exactProd.image) ||
        (firstProd && firstProd.image) ||
        guessPresetImage(bill.merchant, bill.title);
      if (matched) {
        bill.itemImage = matched;
        billChanged = true;
      }
    }
  });
  if (billChanged) saveBills();
}

function ensureRuby30OrderAndProducts() {
  if (localStorage.getItem(STORAGE_RUBY30_ORDER_ADDED_KEY)) {
    return;
  }

  let rubyShop = shops.find((s) => s.name === "ruby30的小店");
  let shopsChanged = false;
  if (!rubyShop) {
    rubyShop = sanitizeShop({
      id: "shop-ruby30",
      name: "ruby30的小店",
      tag: "淘宝",
      avatar: "",
      payeeFull: "ruby30的小店",
      products: [],
    });
    if (rubyShop) {
      shops.unshift(rubyShop);
      shopsChanged = true;
    }
  }

  if (rubyShop) {
    const requiredProducts = [
      {
        id: "prod-ruby30-giftcard",
        title: "Google Play 礼品卡代充",
        price: 680.0,
        spec: "美区/港区代充 · 7天无理由退货",
        image: "./icons/product-google-play.svg",
      },
      {
        id: "prod-ruby30-google",
        title: "GOOGLE （代）",
        price: 1505.3,
        spec: "7天无理由退货",
        image: "./icons/product-google-play.svg",
      },
    ];
    requiredProducts.forEach((reqProd) => {
      if (!rubyShop.products.some((p) => p.title === reqProd.title)) {
        const sanitized = sanitizeProduct(reqProd);
        if (sanitized) {
          rubyShop.products.unshift(sanitized);
          shopsChanged = true;
        }
      }
    });
  }
  if (shopsChanged) saveShops();

  if (!bills.some((b) => b.merchant === "ruby30的小店")) {
    const rubyTradeTime = toDatetimeLocalValue(new Date(Date.now() - 3600 * 1000));
    const rubyOrder = sanitizeBill({
      merchant: "ruby30的小店",
      title: "GOOGLE （代）",
      amount: 1505.3,
      originalPrice: 1505.3,
      discount: 0,
      shipping: 0,
      status: "pending",
      paymentMethod: "支付宝",
      payeeFull: "ruby30的小店",
      tradeTime: rubyTradeTime,
      orderNo: "5127979033337100032",
      merchantOrderNo: generateMerchantOrderNo(rubyTradeTime),
      itemImage: "./icons/product-google-play.svg",
      note: "7天无理由退货",
    });
    if (rubyOrder) {
      bills.unshift(rubyOrder);
      saveBills();
    }
  }

  localStorage.setItem(STORAGE_RUBY30_ORDER_ADDED_KEY, "1");
}

function ensureRuby30TwoOrders() {
  if (localStorage.getItem(STORAGE_RUBY30_TWO_ORDERS_KEY)) {
    return;
  }

  const targetOrders = [
    {
      merchant: "ruby30的小店",
      title: "GOOGLE （代）",
      amount: 1505.3,
      originalPrice: 1505.3,
      discount: 0,
      shipping: 0,
      status: "success",
      paymentMethod: "支付宝",
      payeeFull: "ruby30的小店",
      tradeTime: "2026-12-16T11:58:34",
      orderNo: "5127979033337161158",
      merchantOrderNo: "2026121622001183145733115894",
      itemImage: "./icons/product-google-play.svg",
      note: "Google AI Pro (5 TB) · 199.99美元/年（SOP.3347-0643-7315-61882）",
    },
    {
      merchant: "ruby30的小店",
      title: "GOOGLE （代）",
      amount: 1505.3,
      originalPrice: 1505.3,
      discount: 0,
      shipping: 0,
      status: "success",
      paymentMethod: "支付宝",
      payeeFull: "ruby30的小店",
      tradeTime: "2026-12-18T16:07:23",
      orderNo: "5127979033337181607",
      merchantOrderNo: "2026121822001183145733160792",
      itemImage: "./icons/product-google-play.svg",
      note: "Google AI Ultra (30 TB) · 199.99美元/月（SOP.3320-1428-7974-38380）",
    },
  ];

  let changed = false;
  targetOrders.forEach((rawOrder) => {
    if (!bills.some((b) => b.orderNo === rawOrder.orderNo)) {
      const sanitized = sanitizeBill(rawOrder);
      if (sanitized) {
        bills.unshift(sanitized);
        changed = true;
      }
    }
  });

  if (changed) saveBills();
  localStorage.setItem(STORAGE_RUBY30_TWO_ORDERS_KEY, "1");
}

function normalizeTaobaoOrderNumbers() {
  if (localStorage.getItem(STORAGE_ORDER_NUMBERS_NORMALIZED_KEY)) {
    return;
  }
  let changed = false;
  bills.forEach((bill) => {
    if (!/^\d{19}$/.test(bill.orderNo)) {
      bill.orderNo = generateOrderNo();
      changed = true;
    }
    const ymd = getYmdFromTradeTime(bill.tradeTime);
    if (
      !/^\d{28}$/.test(bill.merchantOrderNo) ||
      !bill.merchantOrderNo.startsWith(ymd)
    ) {
      bill.merchantOrderNo = generateMerchantOrderNo(bill.tradeTime);
      changed = true;
    }
  });
  if (changed) saveBills();
  localStorage.setItem(STORAGE_ORDER_NUMBERS_NORMALIZED_KEY, "1");
}

function ensurePresetShops(currentShops) {
  if (localStorage.getItem(STORAGE_RUBY30_MIGRATED_KEY)) {
    return currentShops;
  }
  const presets = createSampleShops().filter(
    (p) => p.name === "ruby30的小店" || p.name === "达不溜ios礼品卡"
  );
  const existingNames = new Set(currentShops.map((s) => s.name));
  const missing = presets.filter((p) => !existingNames.has(p.name));
  const merged = [...missing, ...currentShops];
  localStorage.setItem(STORAGE_RUBY30_MIGRATED_KEY, "1");
  if (missing.length > 0) {
    localStorage.setItem(STORAGE_SHOPS_KEY, JSON.stringify(merged));
  }
  return merged;
}

function loadShops() {
  try {
    const raw = localStorage.getItem(STORAGE_SHOPS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return ensurePresetShops(parsed.map(sanitizeShop).filter(Boolean));
      }
    }
    if (!localStorage.getItem(STORAGE_SHOPS_SEEDED_KEY)) {
      const seeded = createSampleShops();
      localStorage.setItem(STORAGE_SHOPS_SEEDED_KEY, "1");
      localStorage.setItem(STORAGE_RUBY30_MIGRATED_KEY, "1");
      localStorage.setItem(STORAGE_SHOPS_KEY, JSON.stringify(seeded));
      return seeded;
    }
    return ensurePresetShops([]);
  } catch {
    return [];
  }
}

function saveShops() {
  try {
    localStorage.setItem(STORAGE_SHOPS_SEEDED_KEY, "1");
    localStorage.setItem(STORAGE_SHOPS_KEY, JSON.stringify(shops));
    return true;
  } catch {
    showToast("本地存储空间不足，请精简图片大小或使用图片链接");
    return false;
  }
}

function updateMonthOptions() {
  const prev = selectedMonth;
  const months = Array.from(
    new Set(bills.map((b) => getMonthKey(b.tradeTime)).filter(Boolean))
  ).sort((a, b) => b.localeCompare(a));

  monthFilterEl.innerHTML = "";
  const allOpt = document.createElement("option");
  allOpt.value = "all";
  allOpt.textContent = "全部月份";
  monthFilterEl.appendChild(allOpt);

  months.forEach((ym) => {
    const opt = document.createElement("option");
    opt.value = ym;
    opt.textContent = `${ym.slice(0, 4)}年${ym.slice(5, 7)}月`;
    monthFilterEl.appendChild(opt);
  });

  selectedMonth = prev === "all" || months.includes(prev) ? prev : "all";
  monthFilterEl.value = selectedMonth;
}

function renderSummaryAndTabs(monthScopedBills) {
  let successAmount = 0;
  let successCount = 0;
  let pendingAmount = 0;
  let pendingCount = 0;
  let refundAmount = 0;
  let refundCount = 0;

  monthScopedBills.forEach((bill) => {
    if (bill.status === "success") {
      successAmount += bill.amount;
      successCount += 1;
    } else if (bill.status === "pending") {
      pendingAmount += bill.amount;
      pendingCount += 1;
    } else if (bill.status === "refunded") {
      refundAmount += bill.amount;
      refundCount += 1;
    }
  });

  summaryTotalCountEl.textContent = `共 ${monthScopedBills.length} 笔`;
  summarySpendAmountEl.textContent = `-${formatMoney(successAmount)}`;
  summaryPendingInfoEl.textContent = formatMoney(pendingAmount);
  summaryRefundInfoEl.textContent = `+${formatMoney(refundAmount)}`;

  const counts = {
    all: monthScopedBills.length,
    success: successCount,
    pending: pendingCount,
    refunded: refundCount,
  };
  Object.entries(counts).forEach(([key, val]) => {
    const el = statusTabsEl.querySelector(`[data-count-for="${key}"]`);
    if (el) el.textContent = String(val);
  });
}

function renderBills() {
  updateMonthOptions();

  const monthScoped = bills.filter((bill) => {
    if (selectedMonth === "all") return true;
    return getMonthKey(bill.tradeTime) === selectedMonth;
  });

  renderSummaryAndTabs(monthScoped);

  const keyword = searchQuery.trim().toLowerCase();
  const filtered = monthScoped
    .filter((bill) => {
      if (activeStatus !== "all" && bill.status !== activeStatus) return false;
      if (keyword) {
        const hay = `${bill.merchant} ${bill.title} ${bill.orderNo} ${bill.merchantOrderNo} ${bill.paymentMethod} ${bill.category} ${bill.note}`.toLowerCase();
        if (!hay.includes(keyword)) return false;
      }
      return true;
    })
    .sort((a, b) => b.tradeTime.localeCompare(a.tradeTime));

  billsListEl.innerHTML = "";
  filteredCountEl.textContent =
    filtered.length > 0
      ? `共 ${filtered.length} 笔 · 点击查看详情`
      : "暂无匹配账单";

  if (filtered.length === 0) {
    emptyStateEl.classList.remove("hidden");
    if (bills.length === 0) {
      emptyTitleEl.textContent = "暂无付款账单";
      emptyDescEl.textContent =
        "点击右上角“+ 记一笔”添加付款账单，或恢复示例账单体验详情页。";
      loadSampleBtn.classList.remove("hidden");
    } else {
      emptyTitleEl.textContent = "没有符合筛选条件的账单";
      emptyDescEl.textContent = "请尝试切换交易状态、月份或清空搜索词。";
      loadSampleBtn.classList.add("hidden");
    }
    return;
  }

  emptyStateEl.classList.add("hidden");

  filtered.forEach((bill) => {
    const statusInfo = STATUS_META[bill.status] || STATUS_META.success;
    const matchedShop = shops.find((s) => s.name === bill.merchant);
    const li = document.createElement("li");
    li.className = "card tb-order-card";
    li.tabIndex = 0;
    li.setAttribute("role", "button");
    li.setAttribute("aria-label", `查看 ${bill.merchant} 订单详情`);
    li.addEventListener("click", () => openDetailDialog(bill.id));
    li.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openDetailDialog(bill.id);
      }
    });

    const head = document.createElement("div");
    head.className = "tb-order-card-head";

    const shopLeft = document.createElement("div");
    shopLeft.className = "tb-shop-left";

    if (matchedShop && matchedShop.avatar) {
      const shopAvatarImg = document.createElement("img");
      shopAvatarImg.className = "tb-shop-avatar";
      shopAvatarImg.src = matchedShop.avatar;
      shopAvatarImg.alt = bill.merchant;
      shopAvatarImg.onerror = () => shopAvatarImg.remove();
      shopLeft.appendChild(shopAvatarImg);
    }

    const shopTagValue = matchedShop ? matchedShop.tag : "淘宝";
    const brandTag = document.createElement("span");
    brandTag.className = `tb-brand-tag${shopTagValue === "天猫" ? " is-tmall" : ""}`;
    brandTag.textContent = shopTagValue;

    const merchantEl = document.createElement("span");
    merchantEl.className = "tb-shop-name";
    merchantEl.textContent = bill.merchant;

    const arrowEl = document.createElement("span");
    arrowEl.className = "tb-arrow";
    arrowEl.textContent = "›";

    shopLeft.appendChild(brandTag);
    shopLeft.appendChild(merchantEl);
    shopLeft.appendChild(arrowEl);

    const statusText = document.createElement("span");
    statusText.className = `tb-order-status-text${
      bill.status === "refunded" ? " is-refunded" : ""
    }`;
    statusText.textContent = statusInfo.label;

    head.appendChild(shopLeft);
    head.appendChild(statusText);

    const itemRow = document.createElement("div");
    itemRow.className = "tb-order-card-item";

    const thumb = document.createElement("div");
    thumb.className = "tb-order-thumb";
    if (bill.itemImage) {
      const thumbImg = document.createElement("img");
      thumbImg.src = bill.itemImage;
      thumbImg.alt = bill.title;
      thumbImg.onerror = () => {
        renderThumbPlaceholder(thumb, bill.merchant);
      };
      thumb.appendChild(thumbImg);
    } else {
      renderThumbPlaceholder(thumb, bill.merchant);
    }

    const itemInfo = document.createElement("div");
    itemInfo.className = "tb-item-info";

    const titleEl = document.createElement("p");
    titleEl.className = "tb-item-title";
    titleEl.textContent = bill.title;

    const skuEl = document.createElement("p");
    skuEl.className = "tb-item-sku";
    skuEl.textContent = `${bill.note || bill.paymentMethod} · ${formatShortTime(
      bill.tradeTime
    )}`;

    const tagsEl = document.createElement("div");
    tagsEl.className = "tb-item-tags";
    const greenTag = document.createElement("span");
    greenTag.className = "tb-green-tag";
    greenTag.textContent =
      bill.status === "refunded" ? "已退货退款" : "7天无理由退货";
    tagsEl.appendChild(greenTag);

    itemInfo.appendChild(titleEl);
    itemInfo.appendChild(skuEl);
    itemInfo.appendChild(tagsEl);

    const priceCol = document.createElement("div");
    priceCol.className = "tb-item-price-col";
    const unitPrice = document.createElement("span");
    unitPrice.className = "tb-item-price";
    unitPrice.textContent = formatMoney(bill.originalPrice);
    const qtyEl = document.createElement("span");
    qtyEl.className = "tb-item-qty";
    qtyEl.textContent = "x1";
    priceCol.appendChild(unitPrice);
    priceCol.appendChild(qtyEl);

    itemRow.appendChild(thumb);
    itemRow.appendChild(itemInfo);
    itemRow.appendChild(priceCol);

    const summaryRow = document.createElement("div");
    summaryRow.className = "tb-order-summary-row";
    const labelText = bill.status === "pending" ? "需付款" : "实付款";
    summaryRow.appendChild(document.createTextNode(`共1件 ${labelText} `));
    const amtStrong = document.createElement("strong");
    amtStrong.textContent = formatMoney(bill.amount);
    summaryRow.appendChild(amtStrong);

    const actionsRow = document.createElement("div");
    actionsRow.className = "tb-order-card-actions";

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "tb-card-btn";
    delBtn.textContent = "删除订单";
    delBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      if (!window.confirm(`确定删除“${bill.merchant} - ${bill.title}”吗？`)) return;
      bills = bills.filter((item) => item.id !== bill.id);
      saveBills();
      renderBills();
      showToast("订单已删除");
    });

    const detailBtn = document.createElement("button");
    detailBtn.type = "button";
    detailBtn.className = "tb-card-btn";
    detailBtn.textContent = "查看详情";
    detailBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      openDetailDialog(bill.id);
    });

    const primaryBtn = document.createElement("button");
    primaryBtn.type = "button";
    if (bill.status === "pending") {
      primaryBtn.className = "tb-card-btn-orange";
      primaryBtn.textContent = "继续付款";
    } else if (bill.status === "success") {
      primaryBtn.className = "tb-card-btn";
      primaryBtn.textContent = "标记退款";
    } else {
      primaryBtn.className = "tb-card-btn-orange";
      primaryBtn.textContent = "恢复成功";
    }
    primaryBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      if (bill.status === "pending") {
        bill.status = "success";
        showToast("已完成付款，状态更新为交易成功");
      } else if (bill.status === "success") {
        bill.status = "refunded";
        showToast("已标记为已退款");
      } else {
        bill.status = "success";
        showToast("已恢复为交易成功");
      }
      saveBills();
      renderBills();
    });

    actionsRow.appendChild(delBtn);
    actionsRow.appendChild(detailBtn);
    actionsRow.appendChild(primaryBtn);

    li.appendChild(head);
    li.appendChild(itemRow);
    li.appendChild(summaryRow);
    li.appendChild(actionsRow);
    billsListEl.appendChild(li);
  });
}

function closeMoreMenu() {
  detailMoreMenuEl.classList.add("hidden");
  detailMoreBtn.setAttribute("aria-expanded", "false");
}

function hashOrderSeed(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function computeOrderTimeline(bill) {
  const normalized = String(bill.tradeTime || "").replace(" ", "T");
  const createDate = new Date(normalized);
  if (Number.isNaN(createDate.getTime())) {
    const fallback = formatTradeTime(bill.tradeTime);
    return {
      createTime: fallback,
      payTime: fallback,
      shipTime: fallback,
      finishTime: fallback,
    };
  }
  const createMs = createDate.getTime();
  const h = hashOrderSeed(`${bill.orderNo}|${bill.id}`);
  const payOffsetSec = 18 + (h % 148);
  const shipOffsetSec = 20 + ((h >>> 4) % 106);
  const payMs = createMs + payOffsetSec * 1000;
  const shipMs = payMs + shipOffsetSec * 1000;

  const nowMs = Date.now();
  const tenDaysMs = 10 * 86400 * 1000;
  let finishMs;
  if (nowMs - shipMs >= tenDaysMs) {
    const autoSec = 5 + ((h >>> 8) % 41);
    finishMs = Math.min(nowMs, shipMs + tenDaysMs + autoSec * 1000);
  } else {
    const quickMin = 10 + ((h >>> 8) % 36);
    const candidate = shipMs + quickMin * 60 * 1000;
    finishMs = shipMs <= nowMs ? Math.min(nowMs, candidate) : candidate;
  }

  return {
    createTime: formatTradeTime(createDate),
    payTime: formatTradeTime(new Date(payMs)),
    shipTime: formatTradeTime(new Date(shipMs)),
    finishTime: formatTradeTime(new Date(finishMs)),
  };
}

function formatSnapshotDate(isoOrLocal) {
  const normalized = String(isoOrLocal || "").replace(" ", "T");
  const date = new Date(normalized);
  if (Number.isNaN(date.getTime())) return "下单交易快照";
  return `${date.getMonth() + 1}月${date.getDate()}日下单交易快照`;
}

function syncInfoCollapseUI(itemCount) {
  detailInfoExtraEl.classList.toggle("hidden", !detailInfoExpanded);
  detailInfoCountEl.textContent = `共${itemCount}项`;
  detailInfoToggleBtn.classList.toggle("is-open", detailInfoExpanded);
  detailInfoToggleBtn.setAttribute("aria-expanded", String(detailInfoExpanded));
}

function syncPriceCollapseUI() {
  detailPriceBreakdownEl.classList.toggle("hidden", !detailPriceExpanded);
  detailPriceDetailBtn.classList.toggle("is-open", detailPriceExpanded);
  detailPriceDetailBtn.setAttribute("aria-expanded", String(detailPriceExpanded));
}

function openDetailDialog(billId) {
  const bill = bills.find((item) => item.id === billId);
  if (!bill) return;
  activeDetailId = bill.id;
  closeMoreMenu();
  detailPriceExpanded = false;
  syncPriceCollapseUI();

  const statusMeta = STATUS_META[bill.status] || STATUS_META.success;
  detailPageTitleEl.textContent = statusMeta.label;
  detailVisitShopEl.classList.toggle("hidden", bill.status === "refunded");
  detailAftersaleRowEl.classList.toggle("hidden", bill.status !== "success");

  const matchedShop = shops.find((s) => s.name === bill.merchant);
  if (matchedShop && matchedShop.avatar) {
    detailShopAvatarEl.src = matchedShop.avatar;
    detailShopAvatarEl.classList.remove("hidden");
    detailShopAvatarFallbackEl.classList.add("hidden");
    detailShopAvatarEl.onerror = () => {
      detailShopAvatarEl.classList.add("hidden");
      detailShopAvatarFallbackEl.classList.remove("hidden");
    };
  } else {
    detailShopAvatarEl.removeAttribute("src");
    detailShopAvatarEl.classList.add("hidden");
    detailShopAvatarFallbackEl.classList.remove("hidden");
  }
  detailMerchantEl.textContent = bill.merchant;

  detailThumbFallbackEl.textContent = bill.merchant.slice(0, 4);
  if (bill.itemImage) {
    detailThumbImgEl.src = bill.itemImage;
    detailThumbImgEl.classList.remove("hidden");
    detailThumbFallbackEl.classList.add("hidden");
    detailThumbImgEl.onerror = () => {
      detailThumbImgEl.classList.add("hidden");
      detailThumbFallbackEl.classList.remove("hidden");
    };
  } else {
    detailThumbImgEl.removeAttribute("src");
    detailThumbImgEl.classList.add("hidden");
    detailThumbFallbackEl.classList.remove("hidden");
  }

  detailItemTitleEl.textContent = bill.title;
  detailItemSubEl.textContent = bill.note || bill.paymentMethod;
  detailItemSubEl.classList.toggle("hidden", !detailItemSubEl.textContent);
  detailReturnTagEl.textContent =
    bill.status === "refunded"
      ? "已退货退款"
      : bill.note && bill.note.includes("7天无理由退货")
      ? "7天无理由退货"
      : "不支持7天无理由";
  detailInlineActualEl.textContent = formatTaobaoNumber(bill.amount);
  detailUnitPriceEl.textContent = formatTaobaoMoney(bill.originalPrice);

  detailOriginalPriceEl.textContent = formatTaobaoMoney(bill.originalPrice);
  detailDiscountRowEl.classList.toggle("hidden", !(bill.discount > 0));
  detailDiscountEl.textContent = `-${formatTaobaoMoney(bill.discount)}`;
  detailShippingRowEl.classList.toggle("hidden", !(bill.shipping > 0));
  detailShippingEl.textContent = formatTaobaoMoney(bill.shipping);

  detailPayLabelEl.textContent = bill.status === "pending" ? "需付款" : "实付款";
  detailActualPayEl.innerHTML = "";
  const yenEl = document.createElement("span");
  yenEl.className = "tb-yen-md";
  yenEl.textContent = "¥";
  detailActualPayEl.appendChild(yenEl);
  detailActualPayEl.appendChild(document.createTextNode(formatTaobaoNumber(bill.amount)));

  detailPaymentMethodEl.textContent =
    bill.paymentMethod === "支付宝" ? "支付宝支付" : bill.paymentMethod;
  detailNoteEl.textContent = bill.note || "无";
  detailOrderNoEl.textContent = bill.orderNo;
  detailMerchantNoEl.textContent = bill.merchantOrderNo;
  const timeline = computeOrderTimeline(bill);
  detailCreateTimeEl.textContent = timeline.createTime;
  detailPayTimeEl.textContent = timeline.payTime;
  detailShipTimeEl.textContent = timeline.shipTime;
  detailFinishTimeEl.textContent = timeline.finishTime;

  const isPending = bill.status === "pending";
  const isSuccess = bill.status === "success";
  detailPayTimeRowEl.classList.toggle("hidden", isPending);
  detailShipTimeRowEl.classList.toggle("hidden", isPending);
  detailFinishTimeRowEl.classList.toggle("hidden", !isSuccess);

  const itemCount = isPending ? 5 : isSuccess ? 8 : 7;
  syncInfoCollapseUI(itemCount);
  detailSnapshotTextEl.textContent = `凭据：${formatSnapshotDate(bill.tradeTime)}`;

  if (bill.status === "pending") {
    detailSecondaryBtn.textContent = "编辑订单";
    detailStatusActionBtn.textContent = "继续付款";
  } else if (bill.status === "success") {
    detailSecondaryBtn.textContent = "标记退款";
    detailStatusActionBtn.textContent = "再买一单";
  } else {
    detailSecondaryBtn.textContent = "复制订单";
    detailStatusActionBtn.textContent = "恢复交易成功";
  }

  if (!detailDialogEl.open) {
    if (typeof detailDialogEl.showModal === "function") {
      detailDialogEl.showModal();
    } else {
      detailDialogEl.setAttribute("open", "");
    }
  }
}

function closeDetailDialog() {
  activeDetailId = null;
  closeMoreMenu();
  if (typeof detailDialogEl.close === "function" && detailDialogEl.open) {
    detailDialogEl.close();
  } else {
    detailDialogEl.removeAttribute("open");
  }
}

function updateFormImagePreview(src) {
  const safe = isSafeImageSrc(src) ? String(src).trim() : "";
  if (safe) {
    billImagePreviewImgEl.src = safe;
    billImagePreviewImgEl.classList.remove("hidden");
    billImageFallbackEl.classList.add("hidden");
    billImagePreviewImgEl.onerror = () => {
      billImagePreviewImgEl.classList.add("hidden");
      billImageFallbackEl.classList.remove("hidden");
    };
  } else {
    billImagePreviewImgEl.removeAttribute("src");
    billImagePreviewImgEl.classList.add("hidden");
    billImageFallbackEl.classList.remove("hidden");
  }
}

function populateBillProductSelect() {
  billShopProductSelect.innerHTML = "";
  const defaultOpt = document.createElement("option");
  defaultOpt.value = "";
  defaultOpt.textContent = "手动填写或从店铺商品选择...";
  billShopProductSelect.appendChild(defaultOpt);

  shops.forEach((shop) => {
    if (!shop.products.length) return;
    const group = document.createElement("optgroup");
    group.label = `${shop.tag} · ${shop.name}`;
    shop.products.forEach((prod) => {
      const opt = document.createElement("option");
      opt.value = `${shop.id}::${prod.id}`;
      opt.textContent = `${prod.title} (${formatMoney(prod.price)})`;
      group.appendChild(opt);
    });
    billShopProductSelect.appendChild(group);
  });
}

function applyShopProductToBillForm(shop, prod) {
  billMerchantInput.value = shop.name;
  billTitleInput.value = prod.title;
  billAmountInput.value = String(prod.price);
  billOriginalInput.value = String(prod.price);
  billPayeeFullInput.value = shop.payeeFull || shop.name;
  if (prod.spec) billNoteInput.value = prod.spec;
  pendingFormImage = prod.image || "";
  billImageUrlInput.value =
    pendingFormImage && !pendingFormImage.startsWith("data:image/")
      ? pendingFormImage
      : "";
  updateFormImagePreview(pendingFormImage);
}

function openBillDialog(bill = null, preset = null) {
  populateBillProductSelect();
  billShopProductSelect.value = "";
  if (bill) {
    dialogTitleEl.textContent = "编辑付款账单";
    billIdInput.value = bill.id;
    billMerchantInput.value = bill.merchant;
    billTitleInput.value = bill.title;
    pendingFormImage = bill.itemImage || "";
    billImageUrlInput.value =
      pendingFormImage && !pendingFormImage.startsWith("data:image/")
        ? pendingFormImage
        : "";
    updateFormImagePreview(pendingFormImage);
    billAmountInput.value = String(bill.amount);
    billStatusInput.value = bill.status;
    billOriginalInput.value = String(bill.originalPrice);
    billDiscountInput.value = bill.discount > 0 ? String(bill.discount) : "";
    billShippingInput.value = bill.shipping > 0 ? String(bill.shipping) : "";
    billMethodInput.value = bill.paymentMethod;
    billTimeInput.value = bill.tradeTime.slice(0, 16);
    billPayeeFullInput.value = bill.payeeFull;
    billOrderNoInput.value = bill.orderNo;
    billMerchantNoInput.value = bill.merchantOrderNo;
    billNoteInput.value = bill.note;
  } else {
    dialogTitleEl.textContent = "记一笔付款";
    billIdInput.value = "";
    billFormEl.reset();
    pendingFormImage = "";
    billImageUrlInput.value = "";
    updateFormImagePreview("");
    billStatusInput.value = "success";
    billMethodInput.value = "花呗";
    billTimeInput.value = toDatetimeLocalValue();
    if (preset && preset.shop && preset.product) {
      billShopProductSelect.value = `${preset.shop.id}::${preset.product.id}`;
      applyShopProductToBillForm(preset.shop, preset.product);
    }
  }

  if (typeof billDialogEl.showModal === "function") {
    billDialogEl.showModal();
  } else {
    billDialogEl.setAttribute("open", "");
  }
}

function renderShopsList() {
  shopsListEl.innerHTML = "";
  shopsEmptyEl.classList.toggle("hidden", shops.length > 0);

  shops.forEach((shop) => {
    const card = document.createElement("section");
    card.className = "card shop-card";

    const head = document.createElement("div");
    head.className = "shop-card-head";

    const left = document.createElement("div");
    const titleRow = document.createElement("div");
    titleRow.className = "shop-card-title";

    if (shop.avatar) {
      const avImg = document.createElement("img");
      avImg.className = "tb-shop-avatar";
      avImg.src = shop.avatar;
      avImg.alt = shop.name;
      avImg.onerror = () => avImg.remove();
      titleRow.appendChild(avImg);
    }

    const tag = document.createElement("span");
    tag.className = `tb-brand-tag${shop.tag === "天猫" ? " is-tmall" : ""}`;
    tag.textContent = shop.tag;

    const nameEl = document.createElement("h3");
    nameEl.textContent = shop.name;

    titleRow.appendChild(tag);
    titleRow.appendChild(nameEl);

    const subEl = document.createElement("p");
    subEl.className = "shop-card-sub";
    subEl.textContent = `${shop.products.length} 件商品 · ${shop.payeeFull}`;

    left.appendChild(titleRow);
    left.appendChild(subEl);

    const actions = document.createElement("div");
    actions.className = "shop-card-actions";

    const addProdBtn = document.createElement("button");
    addProdBtn.type = "button";
    addProdBtn.className = "mini-action-btn mini-action-orange";
    addProdBtn.textContent = "+ 商品";
    addProdBtn.addEventListener("click", () => openProductFormDialog(shop.id, null));

    const editShopBtn = document.createElement("button");
    editShopBtn.type = "button";
    editShopBtn.className = "mini-action-btn";
    editShopBtn.textContent = "编辑";
    editShopBtn.addEventListener("click", () => openShopFormDialog(shop));

    const delShopBtn = document.createElement("button");
    delShopBtn.type = "button";
    delShopBtn.className = "mini-action-btn mini-action-danger";
    delShopBtn.textContent = "删除";
    delShopBtn.addEventListener("click", () => {
      if (!window.confirm(`确定删除店铺“${shop.name}”及其下全部商品吗？`)) return;
      shops = shops.filter((s) => s.id !== shop.id);
      saveShops();
      renderShopsList();
      populateBillProductSelect();
      showToast("店铺已删除");
    });

    actions.appendChild(addProdBtn);
    actions.appendChild(editShopBtn);
    actions.appendChild(delShopBtn);

    head.appendChild(left);
    head.appendChild(actions);
    card.appendChild(head);

    const prodList = document.createElement("div");
    prodList.className = "shop-products-list";

    if (shop.products.length === 0) {
      const emptyP = document.createElement("p");
      emptyP.className = "shop-no-products";
      emptyP.textContent = "暂无商品，点击右上角“+ 商品”添加";
      prodList.appendChild(emptyP);
    } else {
      shop.products.forEach((prod) => {
        const row = document.createElement("div");
        row.className = "shop-product-row";

        const thumb = document.createElement("div");
        thumb.className = "shop-product-thumb";
        if (prod.image) {
          const img = document.createElement("img");
          img.src = prod.image;
          img.alt = prod.title;
          img.onerror = () => {
            renderThumbPlaceholder(thumb, prod.title);
          };
          thumb.appendChild(img);
        } else {
          renderThumbPlaceholder(thumb, prod.title);
        }

        const info = document.createElement("div");
        info.className = "shop-product-info";

        const titleP = document.createElement("p");
        titleP.className = "shop-product-title";
        titleP.textContent = prod.title;

        const metaP = document.createElement("p");
        metaP.className = "shop-product-meta";
        const priceSpan = document.createElement("span");
        priceSpan.className = "shop-product-price";
        priceSpan.textContent = formatMoney(prod.price);
        metaP.appendChild(priceSpan);
        if (prod.spec) {
          metaP.appendChild(document.createTextNode(prod.spec));
        }

        info.appendChild(titleP);
        info.appendChild(metaP);

        const rowActions = document.createElement("div");
        rowActions.className = "shop-product-actions";

        const billBtn = document.createElement("button");
        billBtn.type = "button";
        billBtn.className = "mini-action-btn mini-action-orange";
        billBtn.textContent = "去记账";
        billBtn.addEventListener("click", () => {
          closeShopDialog();
          openBillDialog(null, { shop, product: prod });
        });

        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.className = "mini-action-btn";
        editBtn.textContent = "编辑";
        editBtn.addEventListener("click", () => openProductFormDialog(shop.id, prod));

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "mini-action-btn mini-action-danger";
        delBtn.textContent = "删";
        delBtn.addEventListener("click", () => {
          if (!window.confirm(`确定删除商品“${prod.title}”吗？`)) return;
          shop.products = shop.products.filter((p) => p.id !== prod.id);
          saveShops();
          renderShopsList();
          populateBillProductSelect();
          showToast("商品已删除");
        });

        rowActions.appendChild(billBtn);
        rowActions.appendChild(editBtn);
        rowActions.appendChild(delBtn);

        row.appendChild(thumb);
        row.appendChild(info);
        row.appendChild(rowActions);
        prodList.appendChild(row);
      });
    }

    card.appendChild(prodList);
    shopsListEl.appendChild(card);
  });
}

function openShopDialog() {
  renderShopsList();
  if (typeof shopDialogEl.showModal === "function") {
    shopDialogEl.showModal();
  } else {
    shopDialogEl.setAttribute("open", "");
  }
}

function closeShopDialog() {
  if (typeof shopDialogEl.close === "function" && shopDialogEl.open) {
    shopDialogEl.close();
  } else {
    shopDialogEl.removeAttribute("open");
  }
}

function updateShopAvatarPreview(src) {
  const safe = isSafeImageSrc(src) ? String(src).trim() : "";
  if (safe) {
    shopAvatarPreviewImgEl.src = safe;
    shopAvatarPreviewImgEl.classList.remove("hidden");
    shopAvatarFallbackEl.classList.add("hidden");
    shopAvatarPreviewImgEl.onerror = () => {
      shopAvatarPreviewImgEl.classList.add("hidden");
      shopAvatarFallbackEl.classList.remove("hidden");
    };
  } else {
    shopAvatarPreviewImgEl.removeAttribute("src");
    shopAvatarPreviewImgEl.classList.add("hidden");
    shopAvatarFallbackEl.classList.remove("hidden");
  }
}

function openShopFormDialog(shop = null) {
  if (shop) {
    shopFormTitleEl.textContent = "编辑店铺";
    shopIdInput.value = shop.id;
    shopNameInput.value = shop.name;
    shopTagInput.value = shop.tag;
    shopPayeeInput.value = shop.payeeFull;
    pendingShopAvatar = shop.avatar || "";
    shopAvatarUrlInput.value =
      pendingShopAvatar && !pendingShopAvatar.startsWith("data:image/")
        ? pendingShopAvatar
        : "";
    updateShopAvatarPreview(pendingShopAvatar);
  } else {
    shopFormTitleEl.textContent = "新增店铺";
    shopIdInput.value = "";
    shopFormEl.reset();
    shopTagInput.value = "淘宝";
    pendingShopAvatar = "";
    shopAvatarUrlInput.value = "";
    updateShopAvatarPreview("");
  }
  if (typeof shopFormDialogEl.showModal === "function") {
    shopFormDialogEl.showModal();
  } else {
    shopFormDialogEl.setAttribute("open", "");
  }
}

function closeShopFormDialog() {
  if (typeof shopFormDialogEl.close === "function" && shopFormDialogEl.open) {
    shopFormDialogEl.close();
  } else {
    shopFormDialogEl.removeAttribute("open");
  }
}

function updateProductImagePreview(src) {
  const safe = isSafeImageSrc(src) ? String(src).trim() : "";
  if (safe) {
    productImagePreviewImgEl.src = safe;
    productImagePreviewImgEl.classList.remove("hidden");
    productImageFallbackEl.classList.add("hidden");
    productImagePreviewImgEl.onerror = () => {
      productImagePreviewImgEl.classList.add("hidden");
      productImageFallbackEl.classList.remove("hidden");
    };
  } else {
    productImagePreviewImgEl.removeAttribute("src");
    productImagePreviewImgEl.classList.add("hidden");
    productImageFallbackEl.classList.remove("hidden");
  }
}

function openProductFormDialog(shopId, product = null) {
  productShopIdInput.value = shopId;
  if (product) {
    productFormTitleEl.textContent = "编辑店铺商品";
    productIdInput.value = product.id;
    productTitleInput.value = product.title;
    productPriceInput.value = String(product.price);
    productSpecInput.value = product.spec;
    pendingProductImage = product.image || "";
    productImageUrlInput.value =
      pendingProductImage && !pendingProductImage.startsWith("data:image/")
        ? pendingProductImage
        : "";
    updateProductImagePreview(pendingProductImage);
  } else {
    productFormTitleEl.textContent = "添加店铺商品";
    productIdInput.value = "";
    productFormEl.reset();
    productShopIdInput.value = shopId;
    pendingProductImage = "";
    productImageUrlInput.value = "";
    updateProductImagePreview("");
  }
  if (typeof productFormDialogEl.showModal === "function") {
    productFormDialogEl.showModal();
  } else {
    productFormDialogEl.setAttribute("open", "");
  }
}

function closeProductFormDialog() {
  if (typeof productFormDialogEl.close === "function" && productFormDialogEl.open) {
    productFormDialogEl.close();
  } else {
    productFormDialogEl.removeAttribute("open");
  }
}

function closeBillDialog() {
  if (typeof billDialogEl.close === "function" && billDialogEl.open) {
    billDialogEl.close();
  } else {
    billDialogEl.removeAttribute("open");
  }
}

async function copyText(text, label) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    showToast(`已复制${label}`);
  } catch {
    showToast("复制失败，请长按手动复制");
  }
}

function downloadFile(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function escapeCsvCell(value) {
  const str = String(value ?? "");
  if (/[",\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function restoreSampleBills(confirmIfNotEmpty) {
  if (confirmIfNotEmpty && bills.length > 0) {
    if (!window.confirm("将载入 3 笔淘宝示例账单并合并到当前列表顶部，确定继续吗？")) {
      return;
    }
  }
  const samples = createSampleBills();
  bills = [...samples, ...bills];
  saveBills();
  renderBills();
  showToast("已载入淘宝示例账单");
}

function initEvents() {
  openShopsBtn.addEventListener("click", openShopDialog);
  openAddBtn.addEventListener("click", () => openBillDialog(null));
  emptyAddBtn.addEventListener("click", () => openBillDialog(null));
  loadSampleBtn.addEventListener("click", () => restoreSampleBills(false));
  resetSampleBtn.addEventListener("click", () => restoreSampleBills(true));

  closeDialogBtn.addEventListener("click", closeBillDialog);
  cancelDialogBtn.addEventListener("click", closeBillDialog);
  billDialogEl.addEventListener("click", (event) => {
    if (event.target === billDialogEl) closeBillDialog();
  });

  detailBackBtn.addEventListener("click", closeDetailDialog);
  detailMoreBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    const isHidden = detailMoreMenuEl.classList.contains("hidden");
    detailMoreMenuEl.classList.toggle("hidden", !isHidden);
    detailMoreBtn.setAttribute("aria-expanded", String(isHidden));
  });
  detailDialogEl.addEventListener("click", (event) => {
    if (!event.target.closest(".tb-more-wrap")) closeMoreMenu();
  });
  function copyActiveBillSummary() {
    const bill = bills.find((b) => b.id === activeDetailId);
    if (!bill) return;
    const statusLabel = (STATUS_META[bill.status] || STATUS_META.success).label;
    const text = [
      `商户：${bill.merchant}`,
      `商品：${bill.title}`,
      `状态：${statusLabel}`,
      `实付款：${formatMoney(bill.amount)}`,
      `付款方式：${bill.paymentMethod}`,
      `交易时间：${formatTradeTime(bill.tradeTime)}`,
      `订单号：${bill.orderNo}`,
    ].join("\n");
    copyText(text, "账单详情");
  }

  detailMoreMenuEl.addEventListener("click", (event) => {
    const item = event.target.closest("[data-menu-action]");
    if (!item) return;
    const action = item.dataset.menuAction;
    closeMoreMenu();
    const bill = bills.find((b) => b.id === activeDetailId);
    if (!bill) return;
    if (action === "edit") openBillDialog(bill);
    else if (action === "copy") copyActiveBillSummary();
    else if (action === "delete") detailDeleteBtn.click();
  });

  detailPriceDetailBtn.addEventListener("click", () => {
    detailPriceExpanded = !detailPriceExpanded;
    syncPriceCollapseUI();
  });
  detailRecommendBarEl.addEventListener("click", () => {
    showToast("暂无更多同款推荐");
  });
  detailInfoToggleBtn.addEventListener("click", () => {
    detailInfoExpanded = !detailInfoExpanded;
    const bill = bills.find((b) => b.id === activeDetailId);
    const count = !bill ? 8 : bill.status === "pending" ? 5 : bill.status === "success" ? 8 : 7;
    syncInfoCollapseUI(count);
  });
  detailAftersaleBtn.addEventListener("click", () => {
    const bill = bills.find((b) => b.id === activeDetailId);
    if (!bill || bill.status !== "success") return;
    bill.status = "refunded";
    saveBills();
    renderBills();
    openDetailDialog(bill.id);
    showToast("已标记为已退款");
  });
  detailServiceBtn.addEventListener("click", () => {
    showToast("在线客服：可点击复制订单编号联系商家处理");
  });
  detailSecondaryBtn.addEventListener("click", () => {
    const bill = bills.find((b) => b.id === activeDetailId);
    if (!bill) return;
    if (bill.status === "pending") {
      openBillDialog(bill);
    } else if (bill.status === "success") {
      bill.status = "refunded";
      saveBills();
      renderBills();
      openDetailDialog(bill.id);
      showToast("已标记为已退款");
    } else {
      copyActiveBillSummary();
    }
  });

  billShopProductSelect.addEventListener("change", () => {
    const val = billShopProductSelect.value;
    if (!val) return;
    const [shopId, prodId] = val.split("::");
    const shop = shops.find((s) => s.id === shopId);
    const prod = shop && shop.products.find((p) => p.id === prodId);
    if (shop && prod) {
      applyShopProductToBillForm(shop, prod);
    }
  });

  shopBackBtn.addEventListener("click", closeShopDialog);
  openAddShopBtn.addEventListener("click", () => openShopFormDialog(null));
  emptyAddShopBtn.addEventListener("click", () => openShopFormDialog(null));

  closeShopFormBtn.addEventListener("click", closeShopFormDialog);
  cancelShopFormBtn.addEventListener("click", closeShopFormDialog);
  shopFormDialogEl.addEventListener("click", (event) => {
    if (event.target === shopFormDialogEl) closeShopFormDialog();
  });

  shopChooseAvatarBtn.addEventListener("click", () => {
    shopAvatarFileInput.click();
  });

  shopAvatarFileInput.addEventListener("change", async () => {
    const file = shopAvatarFileInput.files && shopAvatarFileInput.files[0];
    shopAvatarFileInput.value = "";
    if (!file) return;
    try {
      const compressed = await compressImageFile(file);
      pendingShopAvatar = compressed;
      shopAvatarUrlInput.value = "";
      updateShopAvatarPreview(pendingShopAvatar);
      showToast("已选择店铺头像");
    } catch (err) {
      showToast(err && err.message ? err.message : "图片处理失败");
    }
  });

  shopClearAvatarBtn.addEventListener("click", () => {
    pendingShopAvatar = "";
    shopAvatarUrlInput.value = "";
    updateShopAvatarPreview("");
  });

  shopAvatarUrlInput.addEventListener("input", () => {
    const val = shopAvatarUrlInput.value.trim();
    pendingShopAvatar = val;
    updateShopAvatarPreview(val);
  });

  shopFormEl.addEventListener("submit", (event) => {
    event.preventDefault();
    const editingId = shopIdInput.value.trim();
    const existing = editingId ? shops.find((s) => s.id === editingId) : null;
    const candidate = sanitizeShop({
      id: editingId || undefined,
      name: shopNameInput.value,
      tag: shopTagInput.value,
      avatar: pendingShopAvatar,
      payeeFull: shopPayeeInput.value || shopNameInput.value,
      products: existing ? existing.products : [],
    });
    if (!candidate) {
      showToast("请填写店铺名称");
      return;
    }
    const prevShops = shops;
    if (existing) {
      shops = shops.map((s) => (s.id === existing.id ? candidate : s));
    } else {
      shops.unshift(candidate);
    }
    if (!saveShops()) {
      shops = prevShops;
      return;
    }
    closeShopFormDialog();
    renderShopsList();
    populateBillProductSelect();
    renderBills();
    showToast(existing ? "店铺已更新" : "已添加新店铺");
  });

  closeProductFormBtn.addEventListener("click", closeProductFormDialog);
  cancelProductFormBtn.addEventListener("click", closeProductFormDialog);
  productFormDialogEl.addEventListener("click", (event) => {
    if (event.target === productFormDialogEl) closeProductFormDialog();
  });

  productChooseImageBtn.addEventListener("click", () => {
    productImageFileInput.click();
  });

  productImageFileInput.addEventListener("change", async () => {
    const file = productImageFileInput.files && productImageFileInput.files[0];
    productImageFileInput.value = "";
    if (!file) return;
    try {
      const compressed = await compressImageFile(file);
      pendingProductImage = compressed;
      productImageUrlInput.value = "";
      updateProductImagePreview(pendingProductImage);
      showToast("已选择商品图片");
    } catch (err) {
      showToast(err && err.message ? err.message : "图片处理失败");
    }
  });

  productClearImageBtn.addEventListener("click", () => {
    pendingProductImage = "";
    productImageUrlInput.value = "";
    updateProductImagePreview("");
  });

  productImageUrlInput.addEventListener("input", () => {
    const val = productImageUrlInput.value.trim();
    pendingProductImage = val;
    updateProductImagePreview(val);
  });

  productFormEl.addEventListener("submit", (event) => {
    event.preventDefault();
    const shopId = productShopIdInput.value.trim();
    const prodId = productIdInput.value.trim();
    const shop = shops.find((s) => s.id === shopId);
    if (!shop) return;

    const candidate = sanitizeProduct({
      id: prodId || undefined,
      title: productTitleInput.value,
      price: productPriceInput.value,
      spec: productSpecInput.value,
      image: pendingProductImage,
    });
    if (!candidate) {
      showToast("请填写商品名称与有效价格");
      return;
    }

    const prevProducts = shop.products;
    if (prodId) {
      shop.products = shop.products.map((p) => (p.id === prodId ? candidate : p));
    } else {
      shop.products = [candidate, ...shop.products];
    }

    if (!saveShops()) {
      shop.products = prevProducts;
      return;
    }
    closeProductFormDialog();
    renderShopsList();
    populateBillProductSelect();
    showToast(prodId ? "商品已更新" : "已添加店铺商品");
  });

  billChooseImageBtn.addEventListener("click", () => {
    billImageFileInput.click();
  });

  billImageFileInput.addEventListener("change", async () => {
    const file = billImageFileInput.files && billImageFileInput.files[0];
    billImageFileInput.value = "";
    if (!file) return;
    try {
      const compressed = await compressImageFile(file);
      pendingFormImage = compressed;
      billImageUrlInput.value = "";
      updateFormImagePreview(pendingFormImage);
      showToast("已选择商品图片");
    } catch (err) {
      showToast(err && err.message ? err.message : "图片处理失败");
    }
  });

  billClearImageBtn.addEventListener("click", () => {
    pendingFormImage = "";
    billImageUrlInput.value = "";
    updateFormImagePreview("");
  });

  billImageUrlInput.addEventListener("input", () => {
    const val = billImageUrlInput.value.trim();
    pendingFormImage = val;
    updateFormImagePreview(val);
  });

  copyOrderBtn.addEventListener("click", () => {
    const bill = bills.find((b) => b.id === activeDetailId);
    if (bill) copyText(bill.orderNo, "订单号");
  });

  copyMerchantNoBtn.addEventListener("click", () => {
    const bill = bills.find((b) => b.id === activeDetailId);
    if (bill) copyText(bill.merchantOrderNo, "支付宝交易号");
  });

  detailStatusActionBtn.addEventListener("click", () => {
    const bill = bills.find((b) => b.id === activeDetailId);
    if (!bill) return;
    if (bill.status === "pending") {
      bill.status = "success";
      saveBills();
      renderBills();
      openDetailDialog(bill.id);
      showToast("已确认付款，状态更新为交易成功");
    } else if (bill.status === "success") {
      closeDetailDialog();
      openBillDialog(null, {
        shop: { name: bill.merchant, payeeFull: bill.payeeFull },
        product: {
          title: bill.title,
          price: bill.amount,
          spec: bill.note,
          image: bill.itemImage,
        },
      });
    } else {
      bill.status = "success";
      saveBills();
      renderBills();
      openDetailDialog(bill.id);
      showToast("已恢复为交易成功");
    }
  });

  detailDeleteBtn.addEventListener("click", () => {
    const bill = bills.find((b) => b.id === activeDetailId);
    if (!bill) return;
    if (!window.confirm(`确定要删除“${bill.merchant} - ${bill.title}”吗？`)) {
      return;
    }
    bills = bills.filter((item) => item.id !== bill.id);
    saveBills();
    closeDetailDialog();
    renderBills();
    showToast("账单已删除");
  });

  billFormEl.addEventListener("submit", (event) => {
    event.preventDefault();
    const editingId = billIdInput.value.trim();
    const existing = editingId ? bills.find((b) => b.id === editingId) : null;

    const candidate = sanitizeBill({
      id: editingId || undefined,
      merchant: billMerchantInput.value,
      title: billTitleInput.value,
      amount: billAmountInput.value,
      status: billStatusInput.value,
      originalPrice: billOriginalInput.value,
      discount: billDiscountInput.value,
      shipping: billShippingInput.value,
      paymentMethod: billMethodInput.value,
      category: existing ? existing.category : "淘宝购物",
      tradeTime: billTimeInput.value,
      payeeFull: billPayeeFullInput.value || billMerchantInput.value,
      orderNo: billOrderNoInput.value,
      merchantOrderNo: billMerchantNoInput.value,
      itemImage: pendingFormImage,
      note: billNoteInput.value,
    });

    if (!candidate) {
      showToast("请填写商户名称、商品说明和有效实付金额");
      return;
    }

    const prevBills = bills;
    if (existing) {
      bills = bills.map((item) => (item.id === existing.id ? candidate : item));
    } else {
      bills.unshift(candidate);
    }

    if (!saveBills()) {
      bills = prevBills;
      return;
    }
    showToast(existing ? "账单已更新" : "已记入新账单");
    closeBillDialog();
    renderBills();
    if (activeDetailId && existing && activeDetailId === existing.id) {
      openDetailDialog(candidate.id);
    }
  });

  statusTabsEl.addEventListener("click", (event) => {
    const btn = event.target.closest(".tb-tab");
    if (!btn) return;
    activeStatus = btn.dataset.status || "all";
    statusTabsEl.querySelectorAll(".tb-tab").forEach((tab) => {
      tab.classList.toggle("active", tab === btn);
    });
    renderBills();
  });

  monthFilterEl.addEventListener("change", () => {
    selectedMonth = monthFilterEl.value;
    renderBills();
  });

  searchInputEl.addEventListener("input", () => {
    searchQuery = searchInputEl.value;
    renderBills();
  });

  exportJsonBtn.addEventListener("click", () => {
    const payload = JSON.stringify({ version: 2, bills, shops }, null, 2);
    downloadFile(
      `taobao-bills-${toDatetimeLocalValue().slice(0, 10)}.json`,
      payload,
      "application/json"
    );
    showToast("已导出账单与店铺备份");
  });

  importJsonBtn.addEventListener("click", () => {
    importFileInput.click();
  });

  importFileInput.addEventListener("change", async () => {
    const file = importFileInput.files && importFileInput.files[0];
    importFileInput.value = "";
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (Array.isArray(parsed)) {
        const valid = parsed.map(sanitizeBill).filter(Boolean);
        if (valid.length === 0 && parsed.length > 0) throw new Error("invalid");
        bills = valid;
        saveBills();
        renderBills();
        showToast(`已导入 ${valid.length} 笔账单`);
        return;
      }
      if (parsed && typeof parsed === "object" && Array.isArray(parsed.bills)) {
        const validBills = parsed.bills.map(sanitizeBill).filter(Boolean);
        bills = validBills;
        saveBills();
        if (Array.isArray(parsed.shops)) {
          shops = parsed.shops.map(sanitizeShop).filter(Boolean);
          saveShops();
          populateBillProductSelect();
        }
        renderBills();
        showToast(`已导入 ${validBills.length} 笔账单`);
        return;
      }
      throw new Error("invalid");
    } catch {
      showToast("导入失败：JSON 格式无效");
    }
  });

  exportCsvBtn.addEventListener("click", () => {
    const headers = [
      "商户/店铺",
      "商品说明",
      "交易状态",
      "实付金额",
      "商品原价",
      "优惠抵扣",
      "运费",
      "付款方式",
      "账单分类",
      "交易时间",
      "订单号",
      "商户订单号",
      "备注",
    ];
    const rows = bills.map((b) => [
      b.merchant,
      b.title,
      (STATUS_META[b.status] || STATUS_META.success).label,
      formatPlainMoney(b.amount),
      formatPlainMoney(b.originalPrice),
      formatPlainMoney(b.discount),
      formatPlainMoney(b.shipping),
      b.paymentMethod,
      b.category,
      formatTradeTime(b.tradeTime),
      b.orderNo,
      b.merchantOrderNo,
      b.note,
    ]);
    const csv =
      "\uFEFF" +
      [headers, ...rows]
        .map((row) => row.map(escapeCsvCell).join(","))
        .join("\n");
    downloadFile(
      `taobao-bills-${toDatetimeLocalValue().slice(0, 10)}.csv`,
      csv,
      "text/csv;charset=utf-8"
    );
    showToast("已导出 CSV 表格");
  });
}

function initInstallPrompt() {
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredPrompt = event;
    installBtnEl.classList.remove("hidden");
  });

  installBtnEl.addEventListener("click", async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    installBtnEl.classList.add("hidden");
  });

  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    installBtnEl.classList.add("hidden");
    updateEnvironmentBadges();
  });
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  const hadController = Boolean(navigator.serviceWorker.controller);
  let reloading = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!hadController || reloading) return;
    reloading = true;
    window.location.reload();
  });
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./sw.js")
      .then((reg) => {
        if (reg && typeof reg.update === "function") {
          reg.update().catch(() => {});
        }
      })
      .catch(() => {});
  });
}

initTheme();
updateEnvironmentBadges();
window.addEventListener("online", updateEnvironmentBadges);
window.addEventListener("offline", updateEnvironmentBadges);
window
  .matchMedia("(display-mode: standalone)")
  .addEventListener("change", updateEnvironmentBadges);

bills = loadBills();
shops = loadShops();
ensureRuby30OrderAndProducts();
ensureRuby30TwoOrders();
normalizeTaobaoOrderNumbers();
backfillImagesForLoadedData();
populateBillProductSelect();
initEvents();
initInstallPrompt();
renderBills();
registerServiceWorker();
